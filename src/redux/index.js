import { combineReducers } from 'redux'
import { productReducer } from './reducer/productReducer'
import { cardReducer } from './reducer/cardReducer'

const rootReducer = combineReducers({productReducer, cardReducer})

export default rootReducer