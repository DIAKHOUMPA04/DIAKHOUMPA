// Script JavaScript pour Kareem Boutique

document.addEventListener('DOMContentLoaded'), function() {
    let panier = 0;

    const produits = document.querySelectorAll('.produit');}
    produits.forEach(produit => {
        produit.addEventListener('click', function() {
            alert('Produit sélectionné: ' + this.querySelector('h3').textContent);
        });
    });

    // Si il y a des boutons ajouter au panier
    const boutons = document.querySelectorAll('.ajouter-panier');
    boutons.forEach(bouton => {
        bouton.addEventListener('click', function(e) {
            e.stopPropagation(); // Empêche le clic sur le produit
            panier++;
            alert('Produit ajouté au panier! Total: ' + panier + ' article(s)');
        });
    });

    // Gestion du formulaire de contact
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Merci pour votre message! Nous vous contacterons bientôt.');
            form.reset();
        });
    }