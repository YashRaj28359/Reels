let arr = [
  {
    username: "alex_morgan",
    profileImg: "https://randomuser.me/api/portraits/men/11.jpg",
    description: "Exploring the mountains today!",
    video: "./reel/video1.mp4",
    isLike: false,
    likeCount: 120,
    commentCount: 34,
    shareCount: 10,
    isFollowed: true
  },
  {
    username: "sophia_arts",
    profileImg: "https://randomuser.me/api/portraits/women/22.jpg",
    description: "New art piece completed 🎨",
    video: "./reel/video2.mp4",
    isLike: true,
    likeCount: 540,
    commentCount: 120,
    shareCount: 45,
    isFollowed: false
  },
  {
    username: "tech_jay",
    profileImg: "https://randomuser.me/api/portraits/men/33.jpg",
    description: "Testing a new JavaScript project!",
    video: "./reel/video3.mp4",
    isLike: false,
    likeCount: 89,
    commentCount: 12,
    shareCount: 5,
    isFollowed: true
  },
  {
    username: "fitness_riya",
    profileImg: "https://randomuser.me/api/portraits/women/44.jpg",
    description: "Morning workout done 💪🔥",
    video: "./reel/video4.mp4",
    isLike: true,
    likeCount: 780,
    commentCount: 98,
    shareCount: 30,
    isFollowed: false
  },
  {
    username: "travel_with_aryan",
    profileImg: "https://randomuser.me/api/portraits/men/55.jpg",
    description: "Sunset at Bali 🌅",
    video: "./reel/video5.mp4",
    isLike: false,
    likeCount: 320,
    commentCount: 40,
    shareCount: 12,
    isFollowed: true
  },
  {
    username: "coding_megha",
    profileImg: "https://randomuser.me/api/portraits/women/66.jpg",
    description: "Solving bugs all night 😭☕",
    video: "./reel/video2.mp4",
    isLike: false,
    likeCount: 212,
    commentCount: 25,
    shareCount: 6,
    isFollowed: false
  },
  {
    username: "chef_rohan",
    profileImg: "https://randomuser.me/api/portraits/men/77.jpg",
    description: "Homemade pizza today! 🍕",
    video: "./reel/video1.mp4",
    isLike: true,
    likeCount: 1500,
    commentCount: 300,
    shareCount: 100,
    isFollowed: false
  },
  {
    username: "fashion_kriti",
    profileImg: "https://randomuser.me/api/portraits/women/88.jpg",
    description: "New outfit of the day ✨",
    video: "./reel/video3.mp4",
    isLike: false,
    likeCount: 640,
    commentCount: 150,
    shareCount: 23,
    isFollowed: true
  },
  {
    username: "music_arav",
    profileImg: "https://randomuser.me/api/portraits/men/99.jpg",
    description: "Working on a new track 🎵",
    video: "./reel/video4.mp4",
    isLike: true,
    likeCount: 450,
    commentCount: 70,
    shareCount: 20,
    isFollowed: false
  },
  {
    username: "nature_anu",
    profileImg: "https://randomuser.me/api/portraits/women/12.jpg",
    description: "Nature is the best healer 🌿💚",
    video: "./reel/video5.mp4",
    isLike: false,
    likeCount: 510,
    commentCount: 60,
    shareCount: 18,
    isFollowed: true
  }
];

let clutter = ""
arr.forEach(function(elem){
    clutter +=` <div class="reel">
            <video muted loop autoplay src="${elem.video}"></video>

            <div class="bottom">
              <div class="user">
                <img 
                  src="${elem.profileImg}""
                />
                <h2>${elem.username}</h2>
                <button>${elem.isFollowed?'Unfollow':'Follow'}</button>
              </div>

            <div id="description">
                ${elem.description}
            </div>
             
            </div>
            <div class="right">
                <div class="icons">
                    <h4>${elem.isLike?'<i class="ri-heart-3-line"></i>':'<i class="love-red ri-heart-3-fill"></i>'} </i></h4>
                    <h6 class="count">${elem.likeCount}</h6>
                </div>
                <div class="icons">
                    <h4><i class="comment ri-chat-3-line"></i></h4>
                    <h6 class="count">${elem.commentCount}</h6>
                </div>
                <div class="icons">
                    <h4><i class="share ri-share-forward-line"></i></h4>
                    <h6 class="count">${elem.shareCount}</h6>
                </div>
                <div class="icons">
                    <h4><i class="ri-more-2-line"></i></h4>
                </div>
            </div>
          </div>
`
    
})

document.querySelector('.Reels-section').innerHTML = clutter
