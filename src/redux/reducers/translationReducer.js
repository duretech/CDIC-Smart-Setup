import { ActionTypes } from "../constants/action-types";
const initialState = {
    translations: {}
};

export const translationReducer = (state = initialState, { type, payload }) => {
    switch (type) {
        case ActionTypes.SET_TRANSLATIONS:
            return {
                ...state,
                translations: payload
            };

        default:
            return state;
    }
};

//export default translationReducer;