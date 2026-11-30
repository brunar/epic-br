'use client';
//import { createRoot } from "react-dom/client";
import { generateGradient, getMatchingPosts } from '@/shared/blog-posts';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function getInitialQuery(searchParams: ReturnType<typeof useSearchParams>) {
  console.log('getInitialQuery runs ONCE');
  return searchParams.get('query') ?? ''; // ?? "" this means it can fallback if is a empty string
}

function UseStatePageContent() {
  //const [isBoolean, setIsBoolean] = useState(true);
  //const [isObj, setIsObj] = useState({});
  //const [isArray, setIsArray] = useState([]);

  //const params = new URLSearchParams(window.location.search); // Not for next.js
  const searchParams = useSearchParams();

  // 🐨 call useState here and initialize the query with an empty string
  //const [query, setQuery] = useState(params.get("query") ?? ""); // Not for next.js
  const [query, setQuery] = useState(() => getInitialQuery(searchParams)); // ?? "" this means it can fallback if is a empty string

  const words = query.split(' ');

  const dogChecked = words.includes('dog');
  const catChecked = words.includes('cat');
  const caterpillarChecked = words.includes('caterpillar');

  // Popstate means button back and forward in the browser
  // When I'm using useSearchParams from next js or params navigation from router react I don't need this useEffect
  // useEffect(() => {
  //   window.addEventListener('popstate', () =>
  //     setQuery(getInitialQuery(searchParams))
  //   );
  // }, []);

  function handleCheck(tag: string, checked: boolean) {
    const newWords = checked ? [...words, tag] : words.filter((w) => w !== tag);
    setQuery(newWords.filter(Boolean).join(' ').trim());

    // if (checked) {
    //   setQuery(query + " " + tag);
    // } else {
    //   setQuery(query.replace(tag, "").trim());
    // }
  }

  return (
    <>
      <form>
        <div>
          <label htmlFor="searchInput">Search:</label>
          <input
            id="searchInput"
            name="query"
            type="search"
            value={query} // add value if you checked cat, dog or catepillar (checkbox) it show on input
            // 🐨 add an onChange handler here that calls setQuery with the event.currentTarget.value
            onChange={(e) => setQuery(e.currentTarget.value)}
          />
        </div>
        <div className="flex gap-8 my-4">
          <label>
            <input
              type="checkbox"
              checked={dogChecked}
              onChange={(e) => handleCheck('dog', e.currentTarget.checked)}
            />{' '}
            🐶 dog
          </label>
          <label>
            <input
              type="checkbox"
              checked={catChecked}
              onChange={(e) => handleCheck('cat', e.currentTarget.checked)}
            />{' '}
            🐱 cat
          </label>
          <label>
            <input
              type="checkbox"
              checked={caterpillarChecked}
              onChange={(e) =>
                handleCheck('caterpillar', e.currentTarget.checked)
              }
            />{' '}
            🐛 caterpillar
          </label>
        </div>
        <button type="submit">Submit</button>
      </form>
      {/* 🐨 pass the query state as a prop */}
      <MatchingPosts query={query} />
    </>
  );
}

export default function UseStatePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UseStatePageContent />
    </Suspense>
  );
}

type PostProps = {
  id: string;
  title: string;
  description: string;
};

function MatchingPosts({ query }: { query: string }) {
  const matchingPosts = getMatchingPosts(query);

  return (
    <ul className="post-list">
      {matchingPosts.map((post: PostProps) => (
        <li key={post.id}>
          <div
            className="post-image"
            style={{ background: generateGradient(post.id) }}
          />
          <a
            href={post.id}
            onClick={(event) => {
              event.preventDefault();
              alert(`Great! Let's go to ${post.id}!`);
            }}
          >
            <h2>{post.title}</h2>
            <p>{post.description}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}
