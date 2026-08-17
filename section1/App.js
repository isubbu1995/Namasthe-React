
const bigParent = React.createElement("div",{id:"bigParent"},
    [
    React.createElement("div",{id:"parent"},
    React.createElement("div",{id:"child"},
        React.createElement("h1",{},
            "Hello world form react!!!"))) ,
    React.createElement("div",{id:"parent"},
    React.createElement("div",{id:"child"},
        React.createElement("h1",{},
            "Hello world form react!!!")
    )
)]
);
const root= ReactDOM.createRoot(document.getElementById("root"));
root.render(bigParent);