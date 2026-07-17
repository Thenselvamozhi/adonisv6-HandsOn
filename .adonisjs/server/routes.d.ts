import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.register': { paramsTuple?: []; params?: {} }
    'auth.me': { paramsTuple?: []; params?: {} }
    'doctors.index': { paramsTuple?: []; params?: {} }
    'doctors.create': { paramsTuple?: []; params?: {} }
    'doctors.store': { paramsTuple?: []; params?: {} }
    'doctors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'doctors.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'doctors.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'doctors.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.register': { paramsTuple?: []; params?: {} }
    'doctors.store': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'auth.me': { paramsTuple?: []; params?: {} }
    'doctors.index': { paramsTuple?: []; params?: {} }
    'doctors.create': { paramsTuple?: []; params?: {} }
    'doctors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'doctors.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'auth.me': { paramsTuple?: []; params?: {} }
    'doctors.index': { paramsTuple?: []; params?: {} }
    'doctors.create': { paramsTuple?: []; params?: {} }
    'doctors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'doctors.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PUT: {
    'doctors.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PATCH: {
    'doctors.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'doctors.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}