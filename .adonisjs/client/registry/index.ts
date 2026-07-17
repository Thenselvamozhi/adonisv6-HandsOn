/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'auth.login': {
    methods: ["POST"],
    pattern: '/login',
    tokens: [{"old":"/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['auth.login']['types'],
  },
  'auth.register': {
    methods: ["POST"],
    pattern: '/register',
    tokens: [{"old":"/register","type":0,"val":"register","end":""}],
    types: placeholder as Registry['auth.register']['types'],
  },
  'auth.me': {
    methods: ["GET","HEAD"],
    pattern: '/me',
    tokens: [{"old":"/me","type":0,"val":"me","end":""}],
    types: placeholder as Registry['auth.me']['types'],
  },
  'doctors.index': {
    methods: ["GET","HEAD"],
    pattern: '/doctors',
    tokens: [{"old":"/doctors","type":0,"val":"doctors","end":""}],
    types: placeholder as Registry['doctors.index']['types'],
  },
  'doctors.create': {
    methods: ["GET","HEAD"],
    pattern: '/doctors/create',
    tokens: [{"old":"/doctors/create","type":0,"val":"doctors","end":""},{"old":"/doctors/create","type":0,"val":"create","end":""}],
    types: placeholder as Registry['doctors.create']['types'],
  },
  'doctors.store': {
    methods: ["POST"],
    pattern: '/doctors',
    tokens: [{"old":"/doctors","type":0,"val":"doctors","end":""}],
    types: placeholder as Registry['doctors.store']['types'],
  },
  'doctors.show': {
    methods: ["GET","HEAD"],
    pattern: '/doctors/:id',
    tokens: [{"old":"/doctors/:id","type":0,"val":"doctors","end":""},{"old":"/doctors/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['doctors.show']['types'],
  },
  'doctors.edit': {
    methods: ["GET","HEAD"],
    pattern: '/doctors/:id/edit',
    tokens: [{"old":"/doctors/:id/edit","type":0,"val":"doctors","end":""},{"old":"/doctors/:id/edit","type":1,"val":"id","end":""},{"old":"/doctors/:id/edit","type":0,"val":"edit","end":""}],
    types: placeholder as Registry['doctors.edit']['types'],
  },
  'doctors.update': {
    methods: ["PUT","PATCH"],
    pattern: '/doctors/:id',
    tokens: [{"old":"/doctors/:id","type":0,"val":"doctors","end":""},{"old":"/doctors/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['doctors.update']['types'],
  },
  'doctors.destroy': {
    methods: ["DELETE"],
    pattern: '/doctors/:id',
    tokens: [{"old":"/doctors/:id","type":0,"val":"doctors","end":""},{"old":"/doctors/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['doctors.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
