function Parent(){
  return (
    <>
    <h1>Parent</h1>
    <Child name="Mubashir" age={20}/>
    </>
  )
}

function Child(props){
  return (
    <>
    <h1>Child</h1>
    <p>{props.name}</p>
    <p>{props.age}</p>
    </>
  )
}

export {Parent, Child};

