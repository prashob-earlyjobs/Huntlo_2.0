import { beforeEach, describe, expect, it, vi } from 'vitest';

const { findOne } = vi.hoisted(() => ({
  findOne: vi.fn(),
}));

vi.mock('../src/modules/vocallabs/client-api-transform.model.js', async () => {
  const actual = await vi.importActual<
    typeof import('../src/modules/vocallabs/client-api-transform.model.js')
  >('../src/modules/vocallabs/client-api-transform.model.js');
  return {
    ...actual,
    ClientApiTransformModel: {
      findOne,
    },
  };
});

import { transformToHuntloPayload } from '../src/modules/vocallabs/client-api-transform.service.js';

describe('transformToHuntloPayload', () => {
  beforeEach(() => {
    findOne.mockReset();
    findOne.mockReturnValue({ lean: async () => null });
  });

  it('keeps Huntlo keys and scrubs vendor names outside recording URLs', async () => {
    const payload = await transformToHuntloPayload({
      callId: 'call-1',
      status: 'completed',
      phone: '+919876543210',
      summary: 'Talked via Vocallabs',
      transcript: 'assistant: hello',
      recordingUrl: 'https://cdn.rylo.club/call.wav',
      duration: 12,
      endedAt: '2026-12-19T00:00:00.000Z',
      agentId: 'agent-1',
      answers: [{ key: 'interest', value: 'Yes from Rylo' }],
    });

    expect(payload.summary).toBe('Talked via Huntlo');
    expect(payload.recordingUrl).toBe('https://cdn.rylo.club/call.wav');
    expect(payload.answers).toEqual([{ key: 'interest', value: 'Yes from Huntlo' }]);
    expect(JSON.stringify(payload).toLowerCase()).not.toMatch(/vocallabs/);
  });

  it('keeps the original recording URL when a custom map renames the field', async () => {
    findOne.mockReturnValue({
      lean: async () => ({ fieldMap: { audio: 'recordingUrl', notes: 'summary' } }),
    });
    const recordingUrl = 'https://cdn.vocallabs.ai/sip_recordings/call-1.wav';
    const payload = await transformToHuntloPayload({
      callId: 'call-1',
      status: 'completed',
      phone: '+919876543210',
      summary: 'Talked via Vocallabs',
      transcript: '',
      recordingUrl,
      duration: 12,
      endedAt: null,
      agentId: 'agent-1',
    });

    expect(payload).toEqual({ audio: recordingUrl, notes: 'Talked via Huntlo' });
  });
});
