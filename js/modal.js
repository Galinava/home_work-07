(() => {
  const refs = {
    openModalBtn: document.querySelector("[data-modal-open]"),
    closeModalBtn: document.querySelector("[data-modal-close]"),
    modal: document.querySelector("[data-modal]"),
    modalCheckbox: document.querySelector("[data-modal-checkbox]"),
    sendModalBtn: document.querySelector("[data-modal-send]"),
  };

  refs.openModalBtn.addEventListener("click", toggleModal);
  refs.closeModalBtn.addEventListener("click", toggleModal);
  refs.modalCheckbox.addEventListener("click", () => {
    refs.sendModalBtn.toggleAttribute("disabled");
  });
  function toggleModal() {
    refs.modal.classList.toggle("is-hidden");
  }
})();
