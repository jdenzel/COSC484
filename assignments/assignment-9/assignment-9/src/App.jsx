import axios from "axios";
import { useState, useEffect } from "react";
import ChatSVG from './assets/chat.svg'
import "./App.css";

function App() {
  const [data, setData] = useState([]);

  // fetch
  useEffect(() => {
    axios
      .get("https://www.jalirani.com/files/barstool.json")
      .then((response) => {
        setData(response.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="article-container">
      {data.map((article) => (
        <div key={article.id} className="article">
          <a href={article.url} target="_blank">
            <img className="thumbnail"
              src={`${article.thumbnail.location}${article.thumbnail.images.small}`}
            ></img>
            <div className="article-content">
              <h3>{article.title}</h3>

              <div className="article-footer">
                <div className="author-info">
                  <img src={article.author.avatar}></img>
                  <p>{article.author.name}</p>
                </div>
                <div className="chat-info">
                  <img className="chat-svg" src={ChatSVG}></img>
                  <p>{article.comment_count}</p>
                </div>
              </div>
            </div>
          </a>
        </div>
      ))}
    </div>
  );
}

export default App;
