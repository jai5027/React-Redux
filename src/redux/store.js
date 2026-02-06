import rootReducer from "./index"
import { createStore } from "redux"
import { persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import persistStore from "redux-persist/es/persistStore"

const persistConfig = {
    key: 'root',
    storage: storage
}

const persistRedducer = persistReducer(persistConfig, rootReducer)

const store = createStore(persistRedducer,
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
)

let persistedStore = persistStore(store)

export {store, persistedStore}
