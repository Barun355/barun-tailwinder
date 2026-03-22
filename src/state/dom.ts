type State = {
    root: HTMLElement | null;
    selector: string;
}

const state: State = {
    root: null,
    selector: "root",
}

function getState(key: keyof State) {
    return state[key];
}

function setState(partial: Partial<State>) {
    Object.assign(state, partial);
}


export { getState, setState };
export default state;