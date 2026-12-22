// Both pages work at the domain root or under a project subdirectory.
export const fast = document.body.dataset.view === 'fast'
export const root = fast ? '../' : './'
