import React from 'react'

import Card from './components/Card';


const users = [
  {
    id: 1,
    name: "Sophie Benette",
    image:
      "https://plus.unsplash.com/premium_photo-1689551670902-19b441a6afde?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Product Designer / Engineer",
    bio: "Believe in creation",
    followers: 312,
    posts: 48,
    verified: true,
  },
  {
    id: 2,
    name: "Alex Carter",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
    profession: "Frontend Developer",
    bio: "Building beautiful web apps",
    followers: 528,
    posts: 93,
    verified: false,
  },
  {
    id: 3,
    name: "Emma Watson",
    image:
      "https://i.pinimg.com/736x/aa/6d/55/aa6d55732dd2223a880ee20b3e8f2fca.jpg",
    profession: "UI/UX Designer",
    bio: "Design is intelligence made visible",
    followers: 921,
    posts: 140,
    verified: true,
  },
  {
    id: 4,
    name: "David Miller",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
    profession: "Software Engineer",
    bio: "Coding with passion",
    followers: 675,
    posts: 72,
    verified: true,
  },
];







const App = () => {
  return (
    
<div className="parent">
  {users.map((user) => (
    <Card key={user.id} user={user} />
  ))}
</div>
  )
}

export default App