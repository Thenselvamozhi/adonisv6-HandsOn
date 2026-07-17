/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    login: typeof routes['auth.login']
    me: typeof routes['auth.me']
  }
  departments: {
    index: typeof routes['departments.index']
    create: typeof routes['departments.create']
    store: typeof routes['departments.store']
    show: typeof routes['departments.show']
    edit: typeof routes['departments.edit']
    update: typeof routes['departments.update']
    destroy: typeof routes['departments.destroy']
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
