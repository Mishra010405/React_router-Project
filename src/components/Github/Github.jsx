import React, {useEffect} from "react";


function Github() {
    const [data, setData] = seState([])
    useEffect(() =>{
        fetch('https:api.github.com/user/hiteshchoudhary')
        .then(Response => Response.json())
        .then(data => {
            console.log(data);
            setData(data);
        })

    },[])
    return (
        <div className="text-center m-4 bg-grey-600 text-white p-4 text-3xl">Github followers : {data.followers}
        <img className="text-center" src={data.avatar_url} alt="Git picture width{300"/>
        </div>
    )
}

export default Github
