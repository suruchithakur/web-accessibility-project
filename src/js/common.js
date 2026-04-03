/**
 * Open the current clicked menu and close the other menus.
 * Exercise 3: Toggle aria-expanded to inform screen readers of open/close state.
 * @param {object} event - The DOM event
 */
function openMenu(event) {
    event.stopPropagation();
    event.preventDefault();

    var currentDropDownButton = event.target;
    var currentDropDownMenu =
        currentDropDownButton.parentNode.querySelector('.dropdown-menu');
    var isOpen = currentDropDownMenu.classList.contains('show');

    // Close all menus and reset aria-expanded
    var dropDownToggles =
        document.querySelectorAll('#nav-bar-content .dropdown-toggle');
    var dropDownMenus =
        document.querySelectorAll('#nav-bar-content .dropdown .dropdown-menu');
    for (var j = 0; j < dropDownMenus.length; j++) {
        dropDownMenus[j].classList.remove('show');
    }
    for (var k = 0; k < dropDownToggles.length; k++) {
        dropDownToggles[k].setAttribute('aria-expanded', 'false');
    }

    if (!isOpen) {
        currentDropDownMenu.classList.add('show');
        // Exercise 3: Announce expanded state to screen readers
        currentDropDownButton.setAttribute('aria-expanded', 'true');
    }
}

/**
 * Close a dropdown menu and return focus to its toggle button.
 * Used by ESC key and TAB-away handlers.
 * @param {Element} toggleButton - The dropdown toggle anchor
 */
function closeMenu(toggleButton) {
    var menu = toggleButton.parentNode.querySelector('.dropdown-menu');
    if (menu && menu.classList.contains('show')) {
        menu.classList.remove('show');
        toggleButton.setAttribute('aria-expanded', 'false');
        toggleButton.focus();
    }
}

/**
 * Exercise 3: ESC key closes an open sub-menu and returns focus to toggle.
 * SPACE key activates menu items (same as ENTER for anchors).
 * TAB away from an open menu closes it.
 */
function handleMenuKeydown(event) {
    var key = event.key || event.keyCode;

    // ESC: close the parent dropdown and focus its toggle
    if (key === 'Escape' || key === 'Esc' || key === 27) {
        var parentDropdown = event.target.closest('.dropdown');
        if (parentDropdown) {
            var toggleButton = parentDropdown.querySelector('.dropdown-toggle');
            closeMenu(toggleButton);
        }
    }

    // SPACE: activate an anchor menu item (default for buttons, not anchors)
    if ((key === ' ' || key === 'Spacebar' || key === 32) &&
            event.target.classList.contains('dropdown-item')) {
        event.preventDefault();
        event.target.click();
    }
}

/**
 * Exercise 3: Close dropdown when TAB takes focus outside of it.
 */
function handleMenuFocusout(event) {
    var dropdown = event.currentTarget.closest('.dropdown');
    if (!dropdown) return;
    // relatedTarget is where focus is going; if it leaves the dropdown, close it
    setTimeout(function () {
        if (!dropdown.contains(document.activeElement)) {
            var toggleButton = dropdown.querySelector('.dropdown-toggle');
            closeMenu(toggleButton);
        }
    }, 0);
}

/**
 * Toggle the navigation content (mobile hamburger).
 * @param {object} event - The DOM event
 */
function toggleNavigation(event) {
    event.stopPropagation();
    event.preventDefault();

    var content = document.getElementById('nav-bar-content');
    var toggler = event.currentTarget;
    if (content.classList.contains('collapse')) {
        content.classList.remove('collapse');
        toggler.setAttribute('aria-expanded', 'true');
    } else {
        content.classList.add('collapse');
        toggler.setAttribute('aria-expanded', 'false');
    }
}

/**
 * Exercise 2: Font size increase / decrease.
 * All font sizes are relative to html root, so we only update html font-size.
 */
function changeFontSize(delta) {
    var root = document.documentElement;
    var currentSize = parseFloat(window.getComputedStyle(root).fontSize);
    var newSize = Math.min(Math.max(currentSize + delta, 12), 24); // clamp 12–24px
    root.style.fontSize = newSize + 'px';
}

document.addEventListener('DOMContentLoaded', function () {
    // --- Dropdown menus ---
    var dropDownToggles =
        document.querySelectorAll('#nav-bar-content .dropdown-toggle');

    for (var i = 0; i < dropDownToggles.length; i++) {
        dropDownToggles[i].addEventListener('click', openMenu, false);
        // Exercise 3: keyboard handlers on each dropdown container
        var dropdownEl = dropDownToggles[i].parentNode;
        dropdownEl.addEventListener('keydown', handleMenuKeydown, false);
        dropdownEl.addEventListener('focusout', handleMenuFocusout, false);
    }

    // Mobile hamburger
    var toggler = document.querySelector('.navbar-toggler');
    if (toggler) {
        toggler.addEventListener('click', toggleNavigation, false);
    }

    // --- Exercise 2: Font size buttons (present on all pages) ---
    var increaseButtons = document.querySelectorAll('.font-increase-button');
    var decreaseButtons = document.querySelectorAll('.font-decrease-button');

    increaseButtons.forEach(function (btn) {
        btn.addEventListener('click', function () { changeFontSize(2); }, false);
    });
    decreaseButtons.forEach(function (btn) {
        btn.addEventListener('click', function () { changeFontSize(-2); }, false);
    });
}, false);
