import React from "react"

function VideoBackground() {

    return ( <
        video className = "video-background"
        autoPlay loop muted >
        <
        source src = "/video/video.mp4"
        type = "video/mp4" / >
        <
        /video>
    )

}

export default VideoBackground