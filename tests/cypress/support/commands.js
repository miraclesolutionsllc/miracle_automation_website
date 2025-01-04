// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('verifyImagesLoaded', () => {
    cy.get('img').each(($img) => {
        cy.wrap($img).scrollIntoView().then(($el) => {
            const src = $el.attr('src'); // Get the image's src attribute for logging

            cy.wrap($img)
                .should('have.prop', 'naturalWidth')
                .and('be.greaterThan', 0, `Image failed to load: ${src}`)
                .wrap($img) // Wrap again to retain a valid DOM subject
                .should('have.prop', 'naturalHeight')
                .and('be.greaterThan', 0, `Image failed to load: ${src}`);
        })
    });
});

Cypress.Commands.add('verifyVideosLoaded', () => {
    cy.get('video').each(($video) => {
        // Ensure the video is loaded by checking the readyState
        cy.wrap($video)
            .should('have.prop', 'readyState')
            .and('eq', 4); // 4 means HAVE_ENOUGH_DATA
    });
});

// Cypress.Commands.add('verifyVideoLoop', () => {
//     cy.get('video').each(($video, index, $list) => {
//         const nextIndex = (index + 1) % $list.length;

//         // Log the current video being processed
//         cy.wrap($video).then(($el) => {
//             console.log(`Checking video: ${$el.attr('src')}`);
//         });

//         // Ensure the video is loaded and playable
//         cy.wrap($video)
//             .should('have.prop', 'readyState')
//             .and('eq', 4) // Check video is ready
//             .invoke('play') // Play the current video
//             .then(() => {
//                 cy.log(`Playing video: ${$video.attr('src')}`);
//             });

//         // Simulate the 'ended' event and check the next video
//         cy.wrap($video)
//             .trigger('ended', { force: true })
//             .then(() => {
//                 const nextVideo = $list[nextIndex];
//                 cy.wrap(nextVideo)
//                     .should('have.prop', 'readyState')
//                     .and('eq', 4) // Ensure the next video is ready
//                     .then(() => {
//                         console.log(`Next video is ready: ${nextVideo.getAttribute('src')}`);
//                     });
//             });
//     });
// });

