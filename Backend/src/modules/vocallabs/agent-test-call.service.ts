import { AgentTestCallModel } from './agent-test-call.model.js';
import { VocallabsCampaignModel } from './vocallabs-campaign.model.js';
import { VocallabsLiveAgentModel } from './vocallabs-live-agent.model.js';

function digits(value: string): string {
  return value.replace(/\D/g, '');
}

export async function organizationForAgent(agentId: string): Promise<string> {
  const id = agentId.trim();
  if (!id) return '';
  const [campaign, liveAgent] = await Promise.all([
    VocallabsCampaignModel.findOne({ agentId: id }).select('organizationId').lean(),
    VocallabsLiveAgentModel.findOne({ agentId: id }).select('organizationId').lean(),
  ]);
  const ids = [
    ...new Set(
      [campaign?.organizationId, liveAgent?.organizationId]
        .map((value) => String(value || '').trim())
        .filter(Boolean)
    ),
  ];
  return ids.length === 1 ? ids[0] ?? '' : '';
}

export async function saveAgentTestCall(input: {
  organizationId?: string | null;
  agentId: string;
  phone: string;
  callId?: string | null;
  prospectId?: string | null;
  source?: string;
}): Promise<void> {
  const agentId = input.agentId.trim();
  if (!agentId) return;
  let organizationId = String(input.organizationId || '').trim();
  if (!organizationId) organizationId = await organizationForAgent(agentId);
  await AgentTestCallModel.create({
    organizationId,
    agentId,
    phone: input.phone.trim().slice(0, 40),
    callId: String(input.callId || '').trim().slice(0, 80),
    prospectId: String(input.prospectId || '').trim().slice(0, 80),
    source: input.source || 'user',
    callStatus: 'call initiated',
  });
}

export type AgentTestCallMatch = {
  id: string;
  organizationId: string;
  agentId: string;
  phone: string;
  callId: string;
};

function toMatch(doc: {
  _id: { toHexString(): string };
  organizationId?: string | null;
  agentId?: string | null;
  phone?: string | null;
  callId?: string | null;
}): AgentTestCallMatch {
  return {
    id: doc._id.toHexString(),
    organizationId: String(doc.organizationId || ''),
    agentId: String(doc.agentId || ''),
    phone: String(doc.phone || ''),
    callId: String(doc.callId || ''),
  };
}

export async function findAgentTestCall(input: {
  callId: string;
  phone?: string;
}): Promise<AgentTestCallMatch | null> {
  const callId = input.callId.trim();
  if (callId) {
    const byId = await AgentTestCallModel.findOne({ callId }).sort({ createdAt: -1 });
    if (byId) return toMatch(byId);
  }

  const phoneDigits = digits(input.phone || '');
  if (phoneDigits.length < 8) return null;
  const suffix = phoneDigits.slice(-10);
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const candidates = await AgentTestCallModel.find({
    phone: { $regex: `${suffix}$` },
    createdAt: { $gte: since },
    $or: [{ callId: '' }, { callId: null }, { callId: { $exists: false } }, ...(callId ? [{ callId }] : [])],
  })
    .sort({ createdAt: -1 })
    .limit(10);
  const match = candidates.find((doc) => {
    const stored = digits(String(doc.phone || ''));
    return stored === phoneDigits || stored.endsWith(phoneDigits) || phoneDigits.endsWith(stored);
  });
  return match ? toMatch(match) : null;
}

export async function updateAgentTestCallResult(input: {
  id: string;
  callId: string;
  status: string;
  summary?: string;
  durationSeconds?: number | null;
  recordingUrl?: string;
  answers?: Array<{ key: string; value: string }>;
  messages?: Array<{ role: string; content: string; createdAt: string }>;
}): Promise<void> {
  const set: Record<string, unknown> = {
    callStatus: input.status.trim().slice(0, 40),
  };
  if ((input.summary || '').trim()) set.callSummary = (input.summary || '').slice(0, 8000);
  if (typeof input.durationSeconds === 'number') set.callDurationSeconds = input.durationSeconds;
  if ((input.recordingUrl || '').trim()) {
    set.callRecordingUrl = (input.recordingUrl || '').trim().slice(0, 2000);
  }
  if ((input.answers ?? []).length > 0) {
    set.callAnswers = (input.answers ?? []).slice(0, 40).map((answer) => ({
      key: answer.key.slice(0, 80),
      value: answer.value.slice(0, 500),
    }));
  }
  if ((input.messages ?? []).length > 0) {
    set.callMessages = (input.messages ?? []).slice(0, 200).map((message) => ({
      role: message.role.slice(0, 40),
      content: message.content.slice(0, 4000),
      createdAt: message.createdAt.slice(0, 40),
    }));
  }
  if (input.callId.trim()) set.callId = input.callId.trim().slice(0, 80);
  await AgentTestCallModel.updateOne({ _id: input.id }, { $set: set });
}

export async function findAgentTestCallByCallId(organizationId: string, callId: string) {
  const id = callId.trim();
  if (!id) return null;
  return AgentTestCallModel.findOne({
    callId: id,
    ...(organizationId ? { organizationId } : {}),
  })
    .sort({ createdAt: -1 })
    .lean();
}
