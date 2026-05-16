import data from './index.js'

function App() {
  return (
    <>
      <h1>{data.name}</h1>
      <img src={data.imageURL}></img>
      <h4>My hobbies: </h4>
      <ul>
        {data.hobbyList.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
     </>
  )
}

export default App
