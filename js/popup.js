// VÉLORA NEW SEASON EDITION POPUP
(function () {
    const popup = document.querySelector("#veloraPopup");
    if (!popup) return;

    const closeButtons = popup.querySelectorAll("[data-popup-close]");
    const todayCheck = popup.querySelector("#popupToday");
    const storageKey = "veloraPopupHiddenUntil";

    function isHiddenToday() {
        try {
            return localStorage.getItem(storageKey) === new Date().toDateString();
        } catch (error) {
            return false;
        }
    }

    function openPopup() {
        popup.classList.add("is-open");
        popup.setAttribute("aria-hidden", "false");
        document.body.classList.add("popup-open");

        const closeButton = popup.querySelector(".velora-popup__close");
        if (closeButton) closeButton.focus({ preventScroll: true });
    }

    function closePopup() {
        if (todayCheck && todayCheck.checked) {
            try {
                localStorage.setItem(storageKey, new Date().toDateString());
            } catch (error) {
                // 저장이 제한된 환경에서는 이번 화면에서만 닫습니다.
            }
        }

        popup.classList.remove("is-open");
        popup.setAttribute("aria-hidden", "true");
        document.body.classList.remove("popup-open");
    }

    closeButtons.forEach(function (button) {
        button.addEventListener("click", closePopup);
    });

    popup.addEventListener("click", function (event) {
        if (event.target === popup) closePopup();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && popup.classList.contains("is-open")) {
            closePopup();
        }
    });

    window.setTimeout(openPopup, 850);
    /* if (!isHiddenToday()) {
        window.setTimeout(openPopup, 850);
    } */
})();
