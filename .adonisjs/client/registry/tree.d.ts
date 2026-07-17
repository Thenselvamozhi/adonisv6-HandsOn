/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    login: typeof routes['auth.login']
    register: typeof routes['auth.register']
    me: typeof routes['auth.me']
  }
  doctors: {
    index: typeof routes['doctors.index']
    create: typeof routes['doctors.create']
    store: typeof routes['doctors.store']
    show: typeof routes['doctors.show']
    edit: typeof routes['doctors.edit']
    update: typeof routes['doctors.update']
    destroy: typeof routes['doctors.destroy']
  }
}
