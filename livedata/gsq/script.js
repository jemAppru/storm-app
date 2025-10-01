//const DATA_ENDPOINT = "https://jsonplaceholder.typicode.com/posts";

const DATA_ENDPOINT  ="http://localhost:3000/bucket/"

// updates data before displaying if older than 30 mins
const DATA_MAX_AGE = 30;

// updates data in background (during playback) if older than 10 mins
const DATA_REFRESH_RATE = 10;

// fallback image url
const FALLBACK_IMG = 'fallback.png';

// global mutable, for fallback control
let CONTENT;

// global mutable, for demo purposes
let DEMO;


const fetchNStoreData = async (endpoint) => {
  try {
    console.log('fetching data from network');

    // fetch data over network, return as json
    const data = await fetch(endpoint, { cache: 'no-store' }).then(async (response) => (await response.json()));

    if (data) {
      // store data in loalStorage
      window.localStorage.setItem(`${endpoint}_data`, JSON.stringify(data));

      // store timestamp for data in loalStorage
      window.localStorage.setItem(`${endpoint}_updated`, new Date());

      return data;
    }
  } catch (error) {
    console.error(error);
  }
};


const getData = async ({ endpoint, maxAge }) => {
  try {
    // check for timestamp (data age) in localStorage
    const updated = window.localStorage[`${endpoint}_updated`] || 0;

    // get data from network if there is no timestamp stored
    if (!updated) return await fetchNStoreData(endpoint);

    // calc elapsed time since update
    const updatedMinutesAgo = (new Date() - new Date(updated)) / 1000 / 60;
    console.log(`updatedMinutesAgo: ${updatedMinutesAgo}`);

    // get data from network if elapsed time is more than maxAge
    if (maxAge < updatedMinutesAgo) return await fetchNStoreData(endpoint);

    // if none of the above, return the data from localStorage
    return JSON.parse(window.localStorage[`${endpoint}_data`]);
  } catch (error) {
    console.error(error);
  }
};


const selectContent = ({ endpoint, playlist }) => {
  // get last id to rotate through playlist
  const lastId = Number(localStorage[`${endpoint}_last`]);
  console.log('lastId', lastId);
  console.log(DATA_ENDPOINT)

  // get index of that id
  const lastPlayedIndex = playlist.findIndex((item) => item.id === lastId); // -1 if not found


  // the next item in the list : or first if at the end
  return (playlist[lastPlayedIndex + 1]) ? playlist[lastPlayedIndex + 1] : playlist[0];
};


function BroadSignPlay() {
  // show fallback if there is no content
  // setTimeout(() => {
  //   if (!CONTENT) ad.style.backgroundImage = `url('${FALLBACK_IMG}')`;
  // }, 500);

  // run getData again but with shorter maxAge
  // i.e. update the data in localStorage while the ad
  // plays so that is it fresh for next playback 
  getData({
    endpoint: DATA_ENDPOINT,
    maxAge: DATA_REFRESH_RATE,
  });

  // auto reload if in demo mode (when client is not a player)
  if (DEMO) setTimeout(() => (location.reload()), 10000);
};


// demo mode, when client is not a player
if (typeof BroadSignObject === 'undefined') DEMO = true;
if (DEMO) setTimeout(() => (BroadSignPlay()), 1000);


// main flow
(async () => {
  try {
    // get data from localStorage or network
    const playlist = await getData({
      endpoint: DATA_ENDPOINT,
      maxAge: DATA_MAX_AGE,
    });

    // guard clause, playlist is undefined or []
    if(!playlist || !playlist.length) return;

    // select content (rotation)
    const content = selectContent({
      endpoint: DATA_ENDPOINT,
      playlist,
    });

    // // use content in ad
    // heading.innerText = content.title;
    // message.innerText = content.body;
    console.log(content[0].bucket_id)

    // // keep track of rotation for next playback
    // localStorage[`${DATA_ENDPOINT}_last`] = content.id;
    // console.log('new id (content.id)', content.id);


    // so that fallback is not shown
    CONTENT = true;    
  } catch (error) {
    console.error(error);
  }
})();
