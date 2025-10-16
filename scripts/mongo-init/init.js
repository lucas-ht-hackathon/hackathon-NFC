const dbName = 'enterprises'

const appDb = db.getSiblingDB(dbName)
appDb.createCollection('enterprises')
