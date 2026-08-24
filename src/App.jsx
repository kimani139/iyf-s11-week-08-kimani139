import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PostCard from './components/PostCard';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
    const [posts, setPosts] = useState([
        {
            id: 1,
            title: "Getting Started with React",
            excerpt: "Learn the basics of React and build your first component.",
            author: "John Doe",
            date: "Jan 15, 2026",
            likes: 5
        },
        {
            id: 2,
            title: "JavaScript Best Practices",
            excerpt: "Write cleaner and more maintainable JavaScript code.",
            author: "Jane Smith",
            date: "Jan 10, 2026",
            likes: 8
        },
        {
            id: 3,
            title: "CSS Grid Mastery",
            excerpt: "Learn how to create complex layouts easily with CSS Grid.",
            author: "Bob Johnson",
            date: "Jan 8, 2026",
            likes: 3
        }
    ]);

    const handleLike = (id) => {
        setPosts(posts.map(post =>
            post.id === id
                ? { ...post, likes: post.likes + 1 }
                : post
        ));
    };

    const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);

    return (
        <div className="app">
            <Header />
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '30px 20px',
                display: 'grid',
                gridTemplateColumns: '2fr 1fr',
                gap: '30px',
                flex: 1
            }}>
                <main>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '20px'
                    }}>
                        <h2 style={{ margin: 0 }}>📝 Latest Posts</h2>
                        <span style={{ color: '#888' }}>
                            ❤️ {totalLikes} total likes
                        </span>
                    </div>
                    
                    {posts.map(post => (
                        <PostCard
                            key={post.id}
                            title={post.title}
                            excerpt={post.excerpt}
                            author={post.author}
                            date={post.date}
                            likes={post.likes}
                            onLike={() => handleLike(post.id)}
                        />
                    ))}
                </main>
                
                <Sidebar />
            </div>
            <Footer />
        </div>
    );
}

export default App;