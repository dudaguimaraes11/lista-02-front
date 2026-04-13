import { useState } from 'react';

export default function ContadorLikes() {
    const [likes, setLikes] = useState(0); 

    function adicionarLike() {
        setLikes(likes + 1); 
    }

    return (
        <div> 
            <p>Likes: {likes}</p>
            <button onClick={adicionarLike}>Like</button>
        </div>
        );
    }