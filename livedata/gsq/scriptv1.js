console.log("yo");
const dataFile =
  "http://localhost:8080/livedata/gsq/data.json?cb=" + Date.now();

fetch(dataFile)
  .then(res => res.json())
  .then(data => console.log(data[0].test))

//get background image
function getImage() {
  let jpgName = "/welcome.jpg?cb=/";
  let image = "http://localhost:8080/livedata/gsq" + jpgName + Date.now();;
  const picture = document.createElement("img");
  picture.setAttribute("class", "overlay op0 animatemain");
  picture.src = image;
  document.getElementById("container").appendChild(picture);

  return true;

}



try {
  getImage() === true;
} catch {
  console.log("we have an error");
  console.log(error);
  displayFallback();
}


