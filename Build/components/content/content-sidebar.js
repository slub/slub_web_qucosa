/**
 *    Content sidebar
 *
 *    @tableofcontent
 *      1. Dependencies
 *      2. Class
 *      3. Export class
 *
 */

/**
 *     @section 1. Dependencies
 */

// import css dependencies

/**
 *     @section 2. Class
 */

class ContentSidebar {
    constructor () {
        // console.log('slider loaded')
        this.init()
    }

    init () {
        this.toggleSidebar()
    }

    toggleSidebar () {
        const sliderButton = document.querySelectorAll('[data-button="sidebarSlider"]')
        const closeSidebar = document.querySelector('.qsa_sidebar__close')
        const sidebar = document.querySelector('.qsa_content-area__sidebar')
        const body = document.querySelector('body')
        const self = this

        if (sliderButton && closeSidebar) {
            sliderButton.forEach(button => {
                button.addEventListener('keydown', e => {
                    if (e.which === 32 || e.which === 13) {
                        self.sliderButtonClick(e.target, sidebar, body)
                    }
                })

                button.onclick = function () {
                    self.sliderButtonClick(this, sidebar, body)
                }
            })

            closeSidebar.addEventListener('keydown', e => {
                if (e.which === 32 || e.which === 13) {
                    self.slideBarClose(sliderButton, sidebar, body)
                }
            })

            closeSidebar.onclick = function () {
                self.slideBarClose(sliderButton, sidebar, body)
            }
        }
    }

    sliderButtonClick (el, sidebar, body) {
        el.classList.add('checked')
        sidebar.classList.toggle('qsa_content-area__sidebar--show')
        body.classList.toggle('no-scroll')
    }

    slideBarClose (sliderButton, sidebar, body) {
        sliderButton.forEach(button => {
            button.classList.remove('checked')
        })
        sidebar.classList.toggle('qsa_content-area__sidebar--show')
        body.classList.toggle('no-scroll')
    }
}

/**
 *     @section 3. Export class
 */

export default (new ContentSidebar())

// end of content-sidebar.js
