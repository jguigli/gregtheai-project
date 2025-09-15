import { randomUUID } from "crypto"

const playbooks = new Map()

export function createPlaybook(playbook) {
    const id = randomUUID().replace(/-/g, '')
    const playbookWithId = {id, ...playbook}
    playbooks.set(id, playbookWithId)
    return playbookWithId
}

export function getPlaybooks() {
    return Object.fromEntries(playbooks)
}

export function getPlaybookById(id) {
    return playbooks.get(id)
}