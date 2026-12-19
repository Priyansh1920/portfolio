// Slugs are public links. Keep them stable when editing titles.
// The first three posts appear on the homepage.
export const posts = [
  {
    slug: "caching-strategies",
    title: "Caching strategies explained",
    topic: "Caching",
    cover: "servers",
    intro: "A hotel changes the price of a room. How long should the old price stay on a guest’s screen?",
    sections: [
      ["Start with the cost of a stale answer",
        "I’d happily cache a hotel photo for a day. I’d be much more careful with the last available room. Both appear on the same page, but showing yesterday’s photo and selling a room twice have very different consequences."],
      ["Who handles the miss?",
        "With cache-aside, the API looks for a key like hotel:42:details in Redis. On a miss, it reads the database, caches the result with an expiry and returns it. A second request can skip that database trip.",
        "With read-through, the application asks a cache that knows how to load a missing value. The difference is who owns the loading code."],
      ["What happens on a write?",
        "A common cache-aside approach is to commit the new price to the database, then invalidate the cached price. A concurrent read can still put an old value back. An expiry limits how long that value sticks around.",
        "A write-through cache waits for the backing store before acknowledging a write. Write-behind acknowledges earlier and saves in the background. If pending writes live only in memory, a crash can lose them."],
      ["Where I draw the line",
        "I’d cache the hotel description, show a recent price on the search screen and recheck price and availability in the booking transaction. That last check matters even with a very short expiry."]
    ],
    reference: ["Microsoft’s cache-aside guide", "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside"]
  },
  {
    slug: "how-a-cdn-works",
    title: "How a CDN delivers content faster",
    topic: "Networking",
    cover: "world",
    intro: "When I worked on image and video delivery for a mobile app, the useful question was how far each file had to travel.",
    sections: [
      ["The first request",
        "Imagine a guest in Bengaluru opening a hotel gallery. The original photos live in an object store in another region. A content delivery network routes the guest to an edge location, often called a point of presence or PoP, chosen for low latency.",
        "If the edge has no copy, it can ask another cache or the origin for the photo. It streams the response to the guest and can keep a copy if the caching rules allow it."],
      ["The next guest",
        "A second guest requesting the same photo through that edge can get a cache hit. The edge serves a fresh copy directly, saving a trip to the origin. A different edge might still need to fetch it."],
      ["When the photo changes",
        "I like versioned filenames for public assets. If the hotel replaces lobby-v1.webp, I publish lobby-v2.webp and update the gallery. The old photo can expire on its own. For an urgent removal, I’d also invalidate the old URL.",
        "To check whether this helps, compare the first and repeat requests in the network panel. Look at the CDN’s cache status, time to first byte and total bytes. A large video can still take a long time to download on a slow connection."]
    ],
    reference: ["How CloudFront serves content", "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html"]
  },
  {
    slug: "scaling-and-latency",
    title: "Why more servers can still mean slow APIs",
    topic: "Performance",
    cover: "rocket",
    intro: "An API has plenty of spare CPU, yet users wait half a second for a response. Where did the time go?",
    sections: [
      ["Count the round trips",
        "Suppose a request loads a hotel, its rooms, the rates and then the cancellation policy. Each query takes 5 ms in the database. The application and database are in different regions, so each trip across the network takes another 100 ms.",
        "Four sequential calls cost about 420 ms. Only 20 ms of that is query execution. Adding three more API servers in the same region leaves those four trips in every request."],
      ["Look for waiting",
        "I’d trace one slow request and compare the time the client library reports with the time the database spends running the query. Connection pool waits and network time can explain a big gap. Under heavy load, I’d also check how long requests sit in the server queue."],
      ["Choose a fix for the delay",
        "If network time dominates, put the service closer to the database or batch related reads. Reducing four trips to two would save about 200 ms in this example. Independent reads can overlap if the database has capacity.",
        "Extra servers help when the queue is the problem. I’d repeat the same load test and compare the 95th percentile response time before calling it a win."]
    ]
  },
  {
    slug: "app-updates",
    title: "When should an app force an update?",
    topic: "Mobile",
    intro: "I built an update prompt for iOS and Android with two possible outcomes. A user could dismiss it or had to upgrade to continue.",
    sections: [
      ["Two different version numbers",
        "I kept the version policy in S3 and checked the store for the latest release. The latest version tells me an update exists. A separate cutoff tells me when the old app can no longer work with the backend."],
      ["Name the boundary carefully",
        "In my flow the cutoff was inclusive. With the last blocked version set to 2.3.0 and the latest release at 2.5.0, version 2.3.0 gets the required prompt, 2.4.0 gets a dismissible one and 2.5.0 gets none.",
        "If the field is called minimumSupportedVersion, equality should pass. I prefer writing a test for the boundary and comparing numeric version parts so 2.10 sorts after 2.9."],
      ["What can wait a day?",
        "I cached the result for 24 hours to avoid a store lookup on every launch. That also delays new rules. Before requiring an upgrade, I’d check that the new build is actually available to that user. A staged rollout can otherwise leave someone stuck on a screen with no way forward."]
    ]
  },
  {
    slug: "cache-eviction",
    title: "What gets evicted when Redis fills up?",
    topic: "Caching",
    intro: "A cache can run out of memory long before the first key expires. That’s where eviction policy matters.",
    sections: [
      ["Expiration and eviction",
        "A time to live, or TTL, sets the lifetime of a key. If memory runs short, an eviction policy can remove a key before its TTL runs out. With noeviction, commands that need more memory can fail instead."],
      ["Yesterday’s bestseller",
        "Imagine a book that got thousands of views yesterday. A new release takes off today. Least recently used (LRU) favors books that people opened recently. Least frequently used (LFU) gives weight to repeated views, with older popularity fading over time. Redis approximates these decisions to limit overhead."],
      ["Watch the misses",
        "I’d compare hits, misses, evictions and database traffic over the same interval. If one popular key expires and hundreds of requests reload it at once, changing eviction policy alone won’t help. Letting one request refresh the value while others wait can protect the database."]
    ],
    reference: ["Redis key eviction policies", "https://redis.io/docs/latest/develop/reference/eviction/"]
  },
  {
    slug: "s3-throughput",
    title: "How parallel reads speed up S3 downloads",
    topic: "Storage",
    intro: "How can a large file arrive faster if every byte still has to cross the network?",
    sections: [
      ["Split the work",
        "Imagine downloading a 100 MiB video. A client can request four separate 25 MiB byte ranges from the same object and write each response to the right offset. While one request waits for data, another can keep the network busy."],
      ["A quick calculation",
        "If a single stream delivers 10 MiB per second, the file takes about ten seconds. Four streams at the same rate could finish in roughly 2.5 seconds. But if the connection tops out at 20 MiB per second, the best possible time is already five seconds, before overhead."],
      ["What I’d measure",
        "I’d test one, two and four connections with the same file and network. I’d stop adding concurrency when throughput levels off or retries rise. Range requests also let the client retry just the failed part. For a file that can change mid-download, pin all requests to one object version."]
    ],
    reference: ["Amazon S3 performance guidelines", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance-guidelines.html"]
  },
  {
    slug: "postgres-foreign-keys",
    title: "A many-to-one relationship in PostgreSQL",
    topic: "Databases",
    intro: "A hotel has many rooms. Each room belongs to one hotel. Where should the relationship live?",
    sections: [
      ["Put the key on the many side",
        "If hotels.id is a bigint primary key, each room can store a hotel_id that references it. Many rooms can use the same value. NOT NULL requires a hotel, and the foreign key makes sure that hotel exists.",
        { code: "CREATE TABLE rooms (\n  id bigint PRIMARY KEY,\n  hotel_id bigint NOT NULL REFERENCES hotels(id),\n  number text NOT NULL,\n  UNIQUE (hotel_id, number)\n);" }],
      ["Why the unique pair?",
        "Two hotels can both have room 101. A unique constraint on number alone would reject the second hotel’s room. Combining hotel_id and number keeps the rule local to each hotel."],
      ["Decide how deletion works",
        "The default constraint prevents deleting a hotel while rooms still reference it. I’d keep that behavior if deleting the rooms could also affect booking history. Archiving a hotel may be a better fit for the product."]
    ],
    reference: ["PostgreSQL constraints", "https://www.postgresql.org/docs/current/ddl-constraints.html"]
  },
  {
    slug: "flatlist-rendering",
    title: "When useCallback helps a FlatList",
    topic: "Mobile",
    intro: "A search field changes every time you type. Does a list of saved books need to render again on every keystroke?",
    sections: [
      ["Look at the props",
        "FlatList compares props by reference. An inline wrapper around renderItem creates a new function every time the parent renders. That can prevent the list from skipping work even if the books haven’t changed."],
      ["Keep the relevant values stable",
        "Here the row needs to know which book is selected. The callback changes when selectedId changes, so unrelated state updates can leave the list props alone.",
        { code: "const renderBook = useCallback(\n  ({ item }) => (\n    <BookRow book={item} selected={item.id === selectedId} />\n  ),\n  [selectedId]\n);\n\nreturn <FlatList data={books} renderItem={renderBook} />;" }],
      ["Measure before adding more memoization",
        "Arrow functions work fine here. The important part is whether the reference changes. If the parent rebuilds the books array every render, stabilizing the callback alone won’t solve the issue. I’d profile a few keystrokes and check which rows actually render."]
    ],
    reference: ["React Native FlatList documentation", "https://reactnative.dev/docs/flatlist"]
  },
  {
    slug: "data-lake-data-leak",
    title: "Data lake or data leak?",
    topic: "Storage",
    intro: "The words sound similar. One describes a place to store data. The other describes something going wrong.",
    sections: [
      ["A lake collects data",
        "Imagine an app that produces booking records, JSON events and hotel photos. A data lake can hold all three in their original formats. Later, an analyst can combine the events and bookings to see which searches led to a reservation."],
      ["A leak exposes data",
        "Suppose someone exports a booking report and posts a public link by mistake. If people outside the intended audience can now read guests’ details, that’s a data leak. The report could have come from a database, a spreadsheet or a lake."],
      ["Follow one record",
        "When I sketch a data flow, I trace one booking from the API to storage and then to the exported report. At each step I ask who can read the copy and how long it needs to exist. It’s easy to overlook a downloaded CSV when all the attention is on the main database."]
    ]
  }
];
