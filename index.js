//  const heading= React.createElement("h1",{id:"heading"},"Namaste from React");
//  console.log(heading)
//     const root=ReactDOM.createRoot(document.getElementById("root"));
//     root.render(heading);


    // <div id="parent">
    //     <div id="child">
    //         <h1>Hii i am an h1 tag</h1>
    //         <h2>Hii i am an h1 tag</h2>
    //     </div>
    // </div>

    //  const headingNested=React.createElement("div",{id:"parent"},
//     React.createElement("div",{id:"child"},
//        [ React.createElement("h1",{},"Hii i am an h1 tag"),
//         React.createElement("h2",{},"Hii i am an h1 tag")])
//  );
//    console.log(headingNested);


    // <div id="parent">
    //     <div id="child1">
    //         <h1>Hii i am an h1 tag</h1>
    //         <h2>Hii i am an h1 tag</h2>
    //     </div>
    //  <div id="child2">
    //         <h1>Hii i am an h1 tag</h1>
    //         <h2>Hii i am an h1 tag</h2>
    //     </div>
    // </div>


const headingNested=React.createElement("div",{id:"parent"},[
    React.createElement("div",{id:"child1"},
       [ React.createElement("h1",{},"Hii i am an h1 tag"),
        React.createElement("h2",{},"Hii i am an h1 tag")]),
         React.createElement("div",{id:"child2"},
       [ React.createElement("h1",{},"Hii i am an h1 tag"),
        React.createElement("h2",{},"Hii i am an h1 tag")])
 ]);
   console.log(headingNested);

 const root=ReactDOM.createRoot(document.getElementById("root"));
 console.log(root)
 root.render(headingNested);


