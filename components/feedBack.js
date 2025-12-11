const commentWrapper = document.querySelector(`.comments`);
const inputText = document.querySelector(`.comment-form >input`);
const btnSubmit = document.querySelector(`.comment-form >button`);
btnSubmit.addEventListener("click", addComment);
function addComment() {
  const comment = document.createElement(`li`);
  const iconDelete = document.createElement(`img`);
  comment.classList.add(`comment`, `bg-secondary`, `flex`, `txt-small`);
  if (inputText.value === ``) {
    return null;
  } else {
    iconDelete.src = "./icon/delete.png";
    comment.textContent = inputText.value;
    commentWrapper.appendChild(comment);
    comment.appendChild(iconDelete);
    inputText.value = "";
  }
  //   iconDelete.addEventListener("click", () => { //one way to remove parent element
  //     comment.remove();
  //   });
  commentWrapper.addEventListener("click", (e) => {
    if (e.target.tagName === `IMG`) {
      e.target.parentElement.remove();
      console.dir(e.target);
    }
  });
}
