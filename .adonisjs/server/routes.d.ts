import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.me': { paramsTuple?: []; params?: {} }
    'departments.index': { paramsTuple?: []; params?: {} }
    'departments.create': { paramsTuple?: []; params?: {} }
    'departments.store': { paramsTuple?: []; params?: {} }
    'departments.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'departments.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'departments.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'departments.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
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
    'departments.store': { paramsTuple?: []; params?: {} }
    'doctors.store': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'auth.me': { paramsTuple?: []; params?: {} }
    'departments.index': { paramsTuple?: []; params?: {} }
    'departments.create': { paramsTuple?: []; params?: {} }
    'departments.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'departments.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'doctors.index': { paramsTuple?: []; params?: {} }
    'doctors.create': { paramsTuple?: []; params?: {} }
    'doctors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'doctors.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'auth.me': { paramsTuple?: []; params?: {} }
    'departments.index': { paramsTuple?: []; params?: {} }
    'departments.create': { paramsTuple?: []; params?: {} }
    'departments.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'departments.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'doctors.index': { paramsTuple?: []; params?: {} }
    'doctors.create': { paramsTuple?: []; params?: {} }
    'doctors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'doctors.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PUT: {
    'departments.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'doctors.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PATCH: {
    'departments.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'doctors.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'departments.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'doctors.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}