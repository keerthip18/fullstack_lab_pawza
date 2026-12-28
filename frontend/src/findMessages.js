// Django's errors can be text, lists or objects inside each other. This finds
// every message in them, however deep it is.
export function findMessages(errors) {
  if (typeof errors === 'string') return [errors]
  return Object.values(errors ?? {}).flatMap(findMessages)
}
