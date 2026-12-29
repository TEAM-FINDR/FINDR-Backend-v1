import { randomUUID } from 'node:crypto';
import { DomainEventType, NewDomainEvent } from '../events/domain-event.types';

export function profileChangedEvent(userId: string): NewDomainEvent {
  return {
    eventKey: `profile.changed:${userId}:${randomUUID()}`,
    eventType: DomainEventType.PROFILE_CHANGED,
    aggregateType: 'user',
    aggregateId: userId,
    payload: { userId },
  };
}
