import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import './App.css';

// ============================================================
// MOCK DATA
// ============================================================
const currentUser = {
  id: 0,
  username: 'PhoenixRising',
  displayName: 'Sam Rivera',
  avatar: '🦅',
  coverGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  bio: 'Survivor. Builder. Stigma-free living. 🌱\nHere for real connections, not pretenses.',
  location: 'Portland, OR',
  joinedDate: 'March 2026',
  anonymous: true,
  disclosure: {
    homelessness: false,
    unemployment: true,
    disability: false,
    mentalHealth: true,
    substanceUse: false
  },
  interests: ['music', 'hiking', 'photography', 'coding', 'poetry', 'recovery'],
  lookingFor: 'any',
  stats: { posts: 47, followers: 128, following: 93, groups: 6 },
  badges: ['🌱 Stigma-Free', '💬 Active Listener', '🤝 Community Builder']
};

const mockProfiles = [
  { id: 1, name: 'Alex', age: 28, avatar: '🎸', bio: 'Looking for genuine connection. Currently unemployed but hopeful.', interests: ['music', 'hiking'], disclosure: ['mental health', 'recovery'], distance: '0.3 mi', online: true },
  { id: 2, name: 'Jordan', age: 34, avatar: '🎨', bio: 'Living with a disability. I value honesty and kindness.', interests: ['art', 'reading'], disclosure: ['disability'], distance: '0.7 mi', online: true },
  { id: 3, name: 'Casey', age: 25, avatar: '🎮', bio: 'In recovery. Stigma-free zone only.', interests: ['gaming', 'yoga'], disclosure: ['substance use'], distance: '1.2 mi', online: false },
  { id: 4, name: 'Riley', age: 31, avatar: '📚', bio: 'Formerly unhoused, now building a new life.', interests: ['books', 'running'], disclosure: ['homelessness'], distance: '2.0 mi', online: true },
  { id: 5, name: 'Morgan', age: 29, avatar: '🌿', bio: 'Sober 2 years. Looking for my people.', interests: ['gardening', 'cooking'], disclosure: ['substance use', 'mental health'], distance: '3.1 mi', online: false },
];

const mockPosts = [
  {
    id: 1, user: { name: 'Alex', avatar: '🎸', username: 'AlexStrums' },
    content: 'Had my first open mic night in months. Hands were shaking but the crowd was incredible. Small wins matter. 🎤✨',
    timestamp: '2h ago', likes: 24, comments: 8, shares: 3, liked: false,
    tags: ['SmallWins', 'MusicHeals'], disclosure: null
  },
  {
    id: 2, user: { name: 'Jordan', avatar: '🎨', username: 'JordanCreates' },
    content: 'Finished a new painting today. Living with chronic pain means some days I can barely hold a brush. Today was a good day. Art saved me.',
    image: true,
    timestamp: '4h ago', likes: 56, comments: 12, shares: 7, liked: true,
    tags: ['ChronicIllness', 'ArtTherapy'], disclosure: 'disability'
  },
  {
    id: 3, user: { name: 'Casey', avatar: '🎮', username: 'CaseyPlays' },
    content: 'Day 730 sober. If you\'re struggling right now: it gets better. One hour at a time. You don\'t have to do it alone. 💪',
    timestamp: '6h ago', likes: 142, comments: 31, shares: 28, liked: false,
    tags: ['Recovery', 'SoberLife', 'YouAreNotAlone'], disclosure: 'substance use'
  },
  {
    id: 4, user: { name: 'Riley', avatar: '📚', username: 'RileyReads' },
    content: 'Got my first apartment key today. After 18 months of couch-surfing and shelters, I have my own space. Crying happy tears. 🏠🔑',
    timestamp: '8h ago', likes: 203, comments: 45, shares: 19, liked: true,
    tags: ['NewBeginnings', 'Housing'], disclosure: 'homelessness'
  },
  {
    id: 5, user: { name: 'PhoenixRising', avatar: '🦅', username: 'PhoenixRising' },
    content: 'Hot take: dating apps should have a "life is complicated" filter instead of pretending everyone has it all together. Who\'s with me?',
    timestamp: '12h ago', likes: 89, comments: 23, shares: 11, liked: false,
    tags: ['RealTalk', 'DatingWhileHuman'], disclosure: null
  },
];

const mockGroups = [
  { id: 1, name: 'Recovery Warriors', members: 342, avatar: '💪', description: 'Support group for people in recovery from substance use. All stages welcome.', category: 'Support', joined: true, online: 12, newPosts: 5 },
  { id: 2, name: 'Art & Healing', members: 189, avatar: '🎨', description: 'Express yourself through art. Share creations, get feedback, find healing through creativity.', category: 'Creative', joined: true, online: 8, newPosts: 3 },
  { id: 3, name: 'PDX Housing Resources', members: 567, avatar: '🏠', description: 'Share housing tips, shelter info, roommate finds, and navigate the system together.', category: 'Resources', joined: false, online: 23, newPosts: 14 },
  { id: 4, name: 'Mental Health Check-In', members: 891, avatar: '🧠', description: 'Daily check-ins, coping strategies, therapy tips. No judgment, all support.', category: 'Support', joined: true, online: 45, newPosts: 22 },
  { id: 5, name: 'Job Hunting Allies', members: 234, avatar: '💼', description: 'Resume help, interview prep, job leads. We lift each other up.', category: 'Employment', joined: false, online: 7, newPosts: 8 },
  { id: 6, name: 'Outdoor Adventures PDX', members: 156, avatar: '🥾', description: 'Free outdoor meetups. Hiking, beach days, park hangouts. Fresh air is better together.', category: 'Social', joined: false, online: 3, newPosts: 1 },
];

const mockResources = [
  { id: 1, name: 'Safe Haven Shelter', category: 'shelter', distance: '0.8 mi', phone: '555-1234', address: '123 Main St', hours: '24/7', rating: 4.2 },
  { id: 2, name: 'Free Mental Health Clinic', category: 'mental health', distance: '1.2 mi', phone: '555-5678', address: '456 Oak Ave', hours: 'Mon-Fri 9am-5pm', rating: 4.7 },
  { id: 3, name: 'Job Training Program', category: 'employment', distance: '2.0 mi', phone: '555-9012', address: '789 Pine Blvd', hours: 'Mon-Fri 8am-4pm', rating: 4.0 },
  { id: 4, name: 'Community Food Bank', category: 'food', distance: '0.5 mi', phone: '555-3456', address: '321 Elm St', hours: 'Tue-Sat 10am-3pm', rating: 4.5 },
];

const mockChats = [
  { id: 1, name: 'Alex', avatar: '🎸', lastMessage: 'Hey, how are you?', time: '10:32 AM', unread: 2, online: true },
  { id: 2, name: 'Jordan', avatar: '🎨', lastMessage: 'I appreciate your honesty', time: 'Yesterday', unread: 0, online: true },
  { id: 3, name: 'Recovery Warriors', avatar: '💪', lastMessage: 'Casey: Day 730! Congrats! 🎉', time: '1h ago', unread: 5, online: false, isGroup: true },
];

const mockFeedStories = [
  { id: 1, text: 'PhoenixRising commented on a post', time: '2m ago' },
  { id: 2, text: 'Alex is now in Recovery Warriors group', time: '15m ago' },
  { id: 3, text: 'Jordan shared a new artwork in Art & Healing', time: '1h ago' },
  { id: 4, text: 'New resource added: Community Food Bank near you', time: '2h ago' },
];

// ============================================================
// SEARCH BAR (sticky, on every page)
// ============================================================
function SearchBar() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  return (
    <div className="search-bar-wrapper">
      <div className={`search-bar ${focused ? 'focused' : ''}`}>
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search people, groups, posts, resources..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
        />
        {query && <button className="clear-search" onClick={() => setQuery('')}>✕</button>}
      </div>
      {focused && query && (
        <div className="search-results-dropdown">
          <div className="search-section-title">People</div>
          {mockProfiles.filter(p => p.name.toLowerCase().includes(query.toLowerCase())).map(p => (
            <Link key={p.id} to={`/profile/${p.id}`} className="search-result-item">
              <span className="search-avatar">{p.avatar}</span>
              <span>{p.name}, {p.age}</span>
            </Link>
          ))}
          <div className="search-section-title">Groups</div>
          {mockGroups.filter(g => g.name.toLowerCase().includes(query.toLowerCase())).map(g => (
            <Link key={g.id} to={`/group/${g.id}`} className="search-result-item">
              <span className="search-avatar">{g.avatar}</span>
              <span>{g.name}</span>
            </Link>
          ))}
          <div className="search-section-title">Resources</div>
          {mockResources.filter(r => r.name.toLowerCase().includes(query.toLowerCase())).map(r => (
            <Link key={r.id} to="/resources" className="search-result-item">
              <span className="search-avatar">📍</span>
              <span>{r.name}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// LOGIN
// ============================================================
function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Bender</h1>
        <p className="tagline">Stigma‑free. Judgment‑free. Real connection.</p>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit">Log In</button>
        </form>
        <p className="auth-note">🔒 All profiles are anonymous by default.<br/>You control what you share.</p>
      </div>
    </div>
  );
}

// ============================================================
// FEED PAGE (Twitter/X style)
// ============================================================
function FeedPage() {
  const [posts, setPosts] = useState(mockPosts);
  const [newPost, setNewPost] = useState('');
  const [activeTab, setActiveTab] = useState('for-you');

  const handleLike = (postId) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        return { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 };
      }
      return p;
    }));
  };

  const handlePost = (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;
    const post = {
      id: Date.now(),
      user: { name: currentUser.displayName, avatar: currentUser.avatar, username: currentUser.username },
      content: newPost,
      timestamp: 'Just now',
      likes: 0, comments: 0, shares: 0, liked: false,
      tags: [], disclosure: null
    };
    setPosts([post, ...posts]);
    setNewPost('');
  };

  return (
    <div className="feed-page">
      <div className="feed-tabs">
        <button className={activeTab === 'for-you' ? 'active' : ''} onClick={() => setActiveTab('for-you')}>For You</button>
        <button className={activeTab === 'following' ? 'active' : ''} onClick={() => setActiveTab('following')}>Following</button>
      </div>

      {/* Compose */}
      <form className="compose-box" onSubmit={handlePost}>
        <div className="compose-avatar">{currentUser.avatar}</div>
        <div className="compose-area">
          <textarea
            placeholder="What's on your mind?"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            maxLength={500}
          />
          <div className="compose-footer">
            <div className="compose-tools">
              <button type="button" className="tool-btn" title="Add image">🖼️</button>
              <button type="button" className="tool-btn" title="Add tag">🏷️</button>
              <button type="button" className="tool-btn" title="Add disclosure">📌</button>
            </div>
            <button type="submit" className="post-btn" disabled={!newPost.trim()}>Post</button>
          </div>
        </div>
      </form>

      {/* Feed Stories */}
      <div className="feed-stories">
        <div className="stories-title">Recent Activity</div>
        {mockFeedStories.map(s => (
          <div key={s.id} className="story-item">
            <span>{s.text}</span>
            <span className="story-time">{s.time}</span>
          </div>
        ))}
      </div>

      {/* Posts */}
      <div className="posts-list">
        {posts.map(post => (
          <PostCard key={post.id} post={post} onLike={handleLike} />
        ))}
      </div>
    </div>
  );
}

function PostCard({ post, onLike }) {
  const [showComments, setShowComments] = useState(false);

  return (
    <div className="post-card">
      <div className="post-header">
        <Link to={`/profile/${post.user.name}`} className="post-user-info">
          <span className="post-avatar">{post.user.avatar}</span>
          <div>
            <span className="post-name">{post.user.name}</span>
            <span className="post-username">@{post.user.username}</span>
            <span className="post-time"> · {post.timestamp}</span>
          </div>
        </Link>
      </div>
      {post.disclosure && (
        <div className="post-disclosure">📌 {post.disclosure}</div>
      )}
      <p className="post-content">{post.content}</p>
      {post.image && <div className="post-image-placeholder">🖼️ Image attachment</div>}
      {post.tags && post.tags.length > 0 && (
        <div className="post-tags">
          {post.tags.map(t => <span key={t} className="post-tag">#{t}</span>)}
        </div>
      )}
      <div className="post-actions">
        <button className="post-action" title="Reply">
          <span>💬</span> {post.comments}
        </button>
        <button className="post-action" title="Share">
          <span>🔄</span> {post.shares}
        </button>
        <button className={`post-action like-btn ${post.liked ? 'liked' : ''}`} onClick={() => onLike(post.id)}>
          <span>{post.liked ? '❤️' : '🤍'}</span> {post.likes}
        </button>
        <button className="post-action" title="Bookmark">
          <span>🔖</span>
        </button>
      </div>
      {showComments && (
        <div className="comments-section">
          <div className="comment">
            <span className="comment-avatar">🎨</span>
            <div><strong>Jordan</strong><p>Beautifully said. Thank you for sharing.</p></div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// SWIPE PAGE (Tinder style)
// ============================================================
function SwipeScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const handleSwipe = (direction) => {
    if (direction === 'left') console.log('Pass');
    else console.log('Like');
    setCurrentIndex((prev) => prev + 1);
  };
  if (currentIndex >= mockProfiles.length) return <div className="container empty-state">No more profiles nearby. Check back later!</div>;
  const profile = mockProfiles[currentIndex];
  return (
    <div className="container">
      <h2 className="section-title">Discover</h2>
      <div className="card" onClick={() => navigate(`/profile/${profile.id}`)}>
        <div className="card-avatar">{profile.avatar}</div>
        {profile.online && <span className="online-dot"></span>}
        <h2>{profile.name}, {profile.age}</h2>
        <p className="card-distance">📍 {profile.distance}</p>
        <p>{profile.bio}</p>
        <div className="interests">{profile.interests.map(i => <span key={i} className="tag">{i}</span>)}</div>
        <div className="disclosure-card">
          <strong>Disclosures:</strong> {profile.disclosure.join(', ')}
        </div>
      </div>
      <div className="swipe-buttons">
        <button className="no" onClick={() => handleSwipe('left')}>✖ Pass</button>
        <button className="yes" onClick={() => handleSwipe('right')}>❤️ Like</button>
      </div>
    </div>
  );
}

// ============================================================
// NEARBY PAGE (map-style list)
// ============================================================
function NearbyPage() {
  const navigate = useNavigate();
  return (
    <div className="nearby-page">
      <div className="nearby-map-placeholder">
        <div className="map-inner">
          <span className="map-icon">🗺️</span>
          <p>Interactive Map</p>
          <p className="map-sub">Real version uses Leaflet + GPS</p>
        </div>
      </div>
      <h2 className="section-title">People Nearby</h2>
      <div className="nearby-list">
        {mockProfiles.map(p => (
          <div key={p.id} className="nearby-item" onClick={() => navigate(`/profile/${p.id}`)}>
            <div className="nearby-avatar">{p.avatar}</div>
            {p.online && <span className="online-dot-small"></span>}
            <div className="nearby-info">
              <h3>{p.name}, {p.age}</h3>
              <p className="nearby-bio">{p.bio}</p>
              <div className="nearby-meta">
                <span>📍 {p.distance}</span>
                {p.online && <span className="online-label">Online</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// GROUPS PAGE
// ============================================================
function GroupsPage() {
  const navigate = useNavigate();
  const [groups, setGroups] = useState(mockGroups);
  const [filter, setFilter] = useState('all');

  const toggleJoin = (id) => {
    setGroups(groups.map(g => g.id === id ? { ...g, joined: !g.joined } : g));
  };

  const categories = ['all', ...new Set(mockGroups.map(g => g.category))];
  const filtered = filter === 'all' ? groups : groups.filter(g => g.category === filter);

  return (
    <div className="groups-page">
      <div className="groups-categories">
        {categories.map(cat => (
          <button key={cat} className={filter === cat ? 'active' : ''} onClick={() => setFilter(cat)}>
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>

      <div className="your-groups">
        <h3>Your Groups</h3>
        <div className="your-groups-grid">
          {groups.filter(g => g.joined).map(g => (
            <Link key={g.id} to={`/group/${g.id}`} className="your-group-card">
              <span className="group-avatar-large">{g.avatar}</span>
              <div className="group-info">
                <h4>{g.name}</h4>
                <p>{g.members.toLocaleString()} members · {g.online} online</p>
                {g.newPosts > 0 && <span className="new-posts-badge">{g.newPosts} new</span>}
              </div>
            </Link>
          ))}
        </div>
      </div>

      <h3 className="section-title">Discover Groups</h3>
      <div className="groups-list">
        {filtered.map(g => (
          <div key={g.id} className="group-card">
            <div className="group-card-header">
              <span className="group-avatar-large">{g.avatar}</span>
              <div className="group-info">
                <h4 onClick={() => navigate(`/group/${g.id}`)}>{g.name}</h4>
                <span className="group-category">{g.category}</span>
                <p>{g.members.toLocaleString()} members · {g.online} online now</p>
              </div>
            </div>
            <p className="group-description">{g.description}</p>
            <button className={g.joined ? 'joined-btn' : 'join-btn'} onClick={() => toggleJoin(g.id)}>
              {g.joined ? '✓ Joined' : 'Join Group'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// GROUP DETAIL PAGE
// ============================================================
function GroupDetailPage() {
  const { id } = useParams();
  const group = mockGroups.find(g => g.id === parseInt(id)) || mockGroups[0];
  const [joined, setJoined] = useState(group.joined);
  const [postText, setPostText] = useState('');
  const [groupPosts, setGroupPosts] = useState([
    { id: 1, user: { name: 'Alex', avatar: '🎸' }, content: 'Hey everyone! How\'s everyone doing today?', time: '1h ago', likes: 5, comments: 3 },
    { id: 2, user: { name: 'Casey', avatar: '🎮' }, content: 'Had a rough week but this group keeps me going. Thanks all.', time: '3h ago', likes: 12, comments: 8 },
  ]);

  const handlePost = (e) => {
    e.preventDefault();
    if (!postText.trim()) return;
    const post = { id: Date.now(), user: { name: currentUser.displayName, avatar: currentUser.avatar }, content: postText, time: 'Just now', likes: 0, comments: 0 };
    setGroupPosts([post, ...groupPosts]);
    setPostText('');
  };

  return (
    <div className="group-detail-page">
      <div className="group-banner" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
        <span className="group-banner-avatar">{group.avatar}</span>
        <h2>{group.name}</h2>
        <p>{group.members.toLocaleString()} members · {group.online} online</p>
      </div>
      <p className="group-description-full">{group.description}</p>
      <button className={joined ? 'joined-btn' : 'join-btn'} onClick={() => setJoined(!joined)}>
        {joined ? '✓ Joined' : 'Join Group'}
      </button>

      {joined && (
        <form className="compose-box small" onSubmit={handlePost}>
          <div className="compose-avatar">{currentUser.avatar}</div>
          <div className="compose-area">
            <textarea placeholder="Share with the group..." value={postText} onChange={(e) => setPostText(e.target.value)} />
            <button type="submit" className="post-btn" disabled={!postText.trim()}>Post</button>
          </div>
        </form>
      )}

      <div className="group-posts">
        {groupPosts.map(post => (
          <div key={post.id} className="post-card">
            <div className="post-header">
              <span className="post-avatar">{post.user.avatar}</span>
              <div><span className="post-name">{post.user.name}</span><span className="post-time"> · {post.time}</span></div>
            </div>
            <p className="post-content">{post.content}</p>
            <div className="post-actions">
              <button className="post-action"><span>💬</span> {post.comments}</button>
              <button className="post-action like-btn"><span>🤍</span> {post.likes}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// RESOURCES PAGE
// ============================================================
function ResourcesScreen() {
  const [catFilter, setCatFilter] = useState('all');
  const categories = ['all', ...new Set(mockResources.map(r => r.category))];
  const filtered = catFilter === 'all' ? mockResources : mockResources.filter(r => r.category === catFilter);

  return (
    <div className="resources-page">
      <div className="resource-map-placeholder">
        <div className="map-inner">
          <span className="map-icon">🗺️</span>
          <p>Resource Map</p>
          <p className="map-sub">Real version uses Leaflet + GPS</p>
        </div>
      </div>
      <h2 className="section-title">Nearby Free Resources</h2>
      <div className="resource-filters">
        {categories.map(cat => (
          <button key={cat} className={catFilter === cat ? 'active' : ''} onClick={() => setCatFilter(cat)}>
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>
      <div className="resource-list">
        {filtered.map(r => (
          <div key={r.id} className="resource-item">
            <h3>{r.name}</h3>
            <span className="category">{r.category}</span>
            <span className="rating">⭐ {r.rating}</span>
            <p>📍 {r.distance} · {r.address}</p>
            <p>📞 {r.phone} · 🕐 {r.hours}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// CHAT LIST
// ============================================================
function ChatList() {
  return (
    <div className="container">
      <h2 className="section-title">Messages</h2>
      <div className="chat-list">
        {mockChats.map(c => (
          <Link to={`/chat/${c.id}`} key={c.id} className="chat-item">
            <div className="chat-item-left">
              <span className="chat-avatar">{c.avatar}</span>
              {c.online && <span className="online-dot-small"></span>}
            </div>
            <div className="chat-item-right">
              <div className="chat-item-top">
                <strong>{c.name}</strong>
                <span className="chat-time">{c.time}</span>
              </div>
              <div className="chat-item-bottom">
                <span className="last-msg">{c.lastMessage}</span>
                {c.unread > 0 && <span className="unread-badge">{c.unread}</span>}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// CHAT WINDOW
// ============================================================
function ChatWindow() {
  const [msg, setMsg] = useState('');
  return (
    <div className="container">
      <div className="chat-window">
        <div className="messages">
          <div className="message received">Hey! I saw your profile. How are you?</div>
          <div className="message sent">Doing well, thanks for reaching out.</div>
          <div className="message received">Wanted to connect. Your posts are really thoughtful.</div>
          <div className="message sent">That means a lot. It's nice to be in a space where you can be real.</div>
        </div>
        <form className="message-form" onSubmit={(e) => { e.preventDefault(); setMsg(''); }}>
          <button type="button" className="attach-btn">📎</button>
          <input type="text" placeholder="Type a message..." value={msg} onChange={(e) => setMsg(e.target.value)} />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

// ============================================================
// PROFILE PAGE (FB + Twitter/X hybrid)
// ============================================================
function ProfilePage() {
  const [activeTab, setActiveTab] = useState('posts');
  const user = currentUser;

  return (
    <div className="profile-page">
      {/* Cover + Avatar */}
      <div className="profile-cover" style={{ background: user.coverGradient }}>
        <div className="profile-avatar-large">{user.avatar}</div>
      </div>

      {/* Info */}
      <div className="profile-info-section">
        <div className="profile-top-row">
          <div>
            <h1 className="profile-display-name">{user.displayName}</h1>
            <p className="profile-username">@{user.username}</p>
          </div>
          <button className="edit-profile-btn">Edit Profile</button>
        </div>

        <p className="profile-bio">{user.bio}</p>

        <div className="profile-meta">
          {user.anonymous && <span className="anon-badge">🔒 Anonymous</span>}
          <span>📍 {user.location}</span>
          <span>📅 Joined {user.joinedDate}</span>
        </div>

        {user.badges.length > 0 && (
          <div className="profile-badges">
            {user.badges.map((b, i) => <span key={i} className="badge">{b}</span>)}
          </div>
        )}

        {/* Stats */}
        <div className="profile-stats">
          <div className="stat"><strong>{user.stats.posts}</strong><span>Posts</span></div>
          <div className="stat"><strong>{user.stats.followers}</strong><span>Followers</span></div>
          <div className="stat"><strong>{user.stats.following}</strong><span>Following</span></div>
          <div className="stat"><strong>{user.stats.groups}</strong><span>Groups</span></div>
        </div>

        {/* Interests */}
        <div className="profile-interests">
          <h4>Interests</h4>
          <div className="interests">{user.interests.map(i => <span key={i} className="tag">{i}</span>)}</div>
        </div>

        {/* Disclosures */}
        <div className="profile-disclosures">
          <h4>Your Disclosures</h4>
          <div className="disclosure-grid">
            {Object.entries(user.disclosure).map(([key, val]) => (
              <div key={key} className={`disclosure-item ${val ? 'active' : ''}`}>
                <span>{val ? '✅' : '⬜'}</span>
                <span>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="profile-tabs">
        {['posts', 'replies', 'media', 'likes'].map(tab => (
          <button key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'posts' && (
        <div className="profile-posts">
          {mockPosts.filter(p => p.user.username === user.username || p.user.name === user.displayName).map(post => (
            <PostCard key={post.id} post={post} onLike={() => {}} />
          ))}
          {mockPosts.filter(p => p.user.username === user.username || p.user.name === user.displayName).length === 0 && (
            <div className="empty-state">No posts yet. Share something!</div>
          )}
        </div>
      )}
      {activeTab === 'replies' && <div className="empty-state">No replies yet.</div>}
      {activeTab === 'media' && <div className="empty-state">No media yet.</div>}
      {activeTab === 'likes' && <div className="empty-state">No liked posts yet.</div>}
    </div>
  );
}

// ============================================================
// OTHER USER PROFILE PAGE
// ============================================================
function OtherProfilePage() {
  const { id } = useParams();
  const profile = mockProfiles.find(p => p.id === parseInt(id)) || mockProfiles[0];
  const [activeTab, setActiveTab] = useState('posts');
  const [followed, setFollowed] = useState(false);

  return (
    <div className="profile-page">
      <div className="profile-cover" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
        <div className="profile-avatar-large">{profile.avatar}</div>
      </div>

      <div className="profile-info-section">
        <div className="profile-top-row">
          <div>
            <h1 className="profile-display-name">{profile.name}, {profile.age}</h1>
            <p className="profile-username">@{profile.name.toLowerCase()}</p>
          </div>
          <div className="profile-actions">
            <button className="message-btn" onClick={() => {}}>💬 Message</button>
            <button className={followed ? 'followed-btn' : 'follow-btn'} onClick={() => setFollowed(!followed)}>
              {followed ? '✓ Following' : 'Follow'}
            </button>
          </div>
        </div>

        <p className="profile-bio">{profile.bio}</p>

        <div className="profile-meta">
          <span>📍 {profile.distance}</span>
          {profile.online && <span className="online-label">Online now</span>}
        </div>

        <div className="profile-disclosures">
          <h4>Disclosures</h4>
          <div className="disclosure-grid">
            {profile.disclosure.map(d => (
              <div key={d} className="disclosure-item active">
                <span>📌</span>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="profile-interests">
          <h4>Interests</h4>
          <div className="interests">{profile.interests.map(i => <span key={i} className="tag">{i}</span>)}</div>
        </div>
      </div>

      <div className="profile-tabs">
        {['posts', 'media'].map(tab => (
          <button key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'posts' && (
        <div className="profile-posts">
          {mockPosts.filter(p => p.user.name === profile.name).map(post => (
            <PostCard key={post.id} post={post} onLike={() => {}} />
          ))}
          {mockPosts.filter(p => p.user.name === profile.name).length === 0 && (
            <div className="empty-state">No posts from {profile.name} yet.</div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================
// NOTIFICATIONS PAGE
// ============================================================
function NotificationsPage() {
  const notifications = [
    { id: 1, type: 'like', text: 'Alex liked your post', time: '5m ago', read: false },
    { id: 2, type: 'follow', text: 'Jordan started following you', time: '1h ago', read: false },
    { id: 3, type: 'comment', text: 'Casey commented on your post: "So true!"', time: '2h ago', read: true },
    { id: 4, type: 'group', text: 'New post in Recovery Warriors', time: '3h ago', read: true },
    { id: 5, type: 'match', text: 'You and Riley liked each other!', time: '1d ago', read: true },
  ];

  return (
    <div className="container">
      <h2 className="section-title">Notifications</h2>
      <div className="notifications-list">
        {notifications.map(n => (
          <div key={n.id} className={`notification-item ${n.read ? 'read' : 'unread'}`}>
            <span className="notif-icon">
              {n.type === 'like' && '❤️'}
              {n.type === 'follow' && '👤'}
              {n.type === 'comment' && '💬'}
              {n.type === 'group' && '👥'}
              {n.type === 'match' && '💕'}
            </span>
            <div className="notif-content">
              <p>{n.text}</p>
              <span className="notif-time">{n.time}</span>
            </div>
            {!n.read && <span className="unread-dot"></span>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP LAYOUT WITH BOTTOM NAV
// ============================================================
function AppLayout() {
  const location = useLocation();
  const isChatWindow = location.pathname.startsWith('/chat/');

  const navItems = [
    { path: '/feed', icon: '🏠', label: 'Feed' },
    { path: '/', icon: '🔥', label: 'Discover' },
    { path: '/nearby', icon: '📍', label: 'Nearby' },
    { path: '/groups', icon: '👥', label: 'Groups' },
    { path: '/chats', icon: '💬', label: 'Chats' },
    { path: '/profile', icon: '👤', label: 'Profile' },
  ];

  return (
    <div className="app">
      <SearchBar />
      {!isChatWindow && (
        <nav className="bottom-nav">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>
      )}
      <Routes>
        <Route path="/" element={<SwipeScreen />} />
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/nearby" element={<NearbyPage />} />
        <Route path="/groups" element={<GroupsPage />} />
        <Route path="/group/:id" element={<GroupDetailPage />} />
        <Route path="/resources" element={<ResourcesScreen />} />
        <Route path="/chats" element={<ChatList />} />
        <Route path="/chat/:id" element={<ChatWindow />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile/:id" element={<OtherProfilePage />} />
      </Routes>
    </div>
  );
}

// ============================================================
// ROOT APP
// ============================================================
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const handleLogin = () => setIsLoggedIn(true);
  if (!isLoggedIn) return <Login onLogin={handleLogin} />;
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
