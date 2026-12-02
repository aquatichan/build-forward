// Opens the contact form in the footer with a topic picked (the form listens for this event).
export const askContact = (topic) => () => window.dispatchEvent(new CustomEvent('contact:topic', { detail: topic }))
