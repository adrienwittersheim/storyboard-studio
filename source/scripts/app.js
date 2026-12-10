function createLocalId(){
  if(typeof crypto.randomUUID==='function')return crypto.randomUUID();
  const bytes=crypto.getRandomValues(new Uint8Array(16));
  bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
  const hex=Array.from(bytes,value=>value.toString(16).padStart(2,'0')).join('');
  return hex.slice(0,8)+'-'+hex.slice(8,12)+'-'+hex.slice(12,16)+'-'+hex.slice(16,20)+'-'+hex.slice(20);
}

const EN={"Vide":"Empty","Rangez vos projets dans des dossiers, et des dossiers dans des dossiers : par exemple Vidéos formation / Sujet 1. Glissez un projet ou un dossier sur un autre dossier pour le déplacer. Le crayon d’une carte, ou F2, renomme le projet sans l’ouvrir.":"Keep projects in folders, and folders inside folders: Training videos / Topic 1, for example. Drag a project or a folder onto another folder to move it. The pencil on a card, or F2, renames the project without opening it.","Dossiers et sous-dossiers":"Folders and subfolders","Sous-dossiers, renommage des projets depuis la bibliothèque et planche allégée.":"Subfolders, renaming projects from the library, and a lighter board.","Version 1.5 · Hors ligne":"Version 1.5 · Offline","Storyboard Studio · 1.5":"Storyboard Studio · 1.5","Version 1.5":"Version 1.5","Un dossier porte déjà ce nom à cet endroit.":"A folder already has this name here.","Un dossier ne peut pas être rangé dans lui-même.":"A folder cannot be placed inside itself.","Dossier déplacé":"Folder moved","Déplier {0}":"Expand {0}","Replier {0}":"Collapse {0}","{0} projet":"{0} project","{0} projets":"{0} projects","{0} dossier":"{0} folder","{0} dossiers":"{0} folders","Créez un projet ou un sous-dossier ici, ou déplacez-y un projet existant.":"Create a project or a subfolder here, or move an existing project in.","Renommer (F2)":"Rename (F2)","Renommer {0}":"Rename {0}","Renommer":"Rename","Nouveau sous-dossier":"New subfolder","Renommer ou déplacer…":"Rename or move…","Le dossier « {0} » sera supprimé. Ses projets et ses sous-dossiers seront conservés dans « {1} ».":"The folder “{0}” will be deleted. Its projects and subfolders will be kept in “{1}”.","Le dossier « {0} » sera supprimé. Ses projets seront conservés dans « Sans dossier » et ses sous-dossiers remonteront d’un niveau.":"The folder “{0}” will be deleted. Its projects will be kept in “Unfiled” and its subfolders will move up one level.","Modifier le dossier":"Edit folder","Au premier niveau":"At the top level","Emplacement":"Location","Nom du nouveau dossier, dans « {0} »":"New folder name, in “{0}”","Chemin du dossier":"Folder path","Sous-dossiers":"Subfolders","Précédente":"Previous","Suivante":"Next","{0} pages · remplace une frame":"{0} pages · replaces one frame","{0} pages":"{0} pages","Exemple : 1–4, 7, 9. Une page devient une frame, dans l’ordre du PDF.":"Example: 1–4, 7, 9. Each page becomes a frame, in the PDF’s order.","Pages":"Pages","La frame {0} n’a pas d’image : un emplacement vide apparaît dans le PDF.":"Frame {0} has no image: an empty slot appears in the PDF.","Les frames {0} n’ont pas d’image : des emplacements vides apparaissent dans le PDF.":"Frames {0} have no image: empty slots appear in the PDF.","Frame précédente":"Previous frame","Frame suivante":"Next frame","Frame précédente (←)":"Previous frame (←)","Frame suivante (→)":"Next frame (→)","Hors des champs de texte.":"Outside text fields.","sur Mac,":"on Mac,","ailleurs.":"elsewhere.","Planche":"Board","Présentation et fichiers":"Presentation and files","Lecture / pause":"Play / pause","+ clic":"+ click","{0} fichier ignoré":"{0} file skipped","{0} fichiers ignorés":"{0} files skipped","{0} frame ajoutée":"{0} frame added","{0} frames ajoutées":"{0} frames added","{0} frame dupliquée":"{0} frame duplicated","{0} frames dupliquées":"{0} frames duplicated","{0} frame déplacée":"{0} frame moved","{0} frames déplacées":"{0} frames moved","{0} frame supprimée":"{0} frame deleted","{0} frames supprimées":"{0} frames deleted","{0} visuel mis à jour":"{0} visual updated","{0} visuels mis à jour":"{0} visuals updated","{0} image correspond à une source existante. La mise à jour conserve les annotations et l’ordre. Les autres fichiers deviennent de nouvelles frames.":"{0} image matches an existing source. Updating keeps the notes and the order. The other files become new frames.","{0} images correspondent à des sources existantes. La mise à jour conserve les annotations et l’ordre. Les autres fichiers deviennent de nouvelles frames.":"{0} images match existing sources. Updating keeps the notes and the order. The other files become new frames.","Aperçu de la couverture. Glissez ou utilisez les flèches pour recadrer.":"Cover preview. Drag or use the arrow keys to reframe.","Aperçu de la couverture":"Cover preview","Changer d’image":"Change image","Importer une image":"Import an image","Préparation de l’image…":"Preparing the image…","Image importée · {0} × {1}":"Imported image · {0} × {1}","Image importée":"Imported image","Aperçu automatique · couverture du PDF":"Automatic preview · PDF cover","Aperçu automatique · première frame":"Automatic preview · first frame","Aucune image pour l’instant":"No image yet","Glissez pour recadrer":"Drag to reframe","Revenir à l’aperçu automatique":"Back to the automatic preview","Visible uniquement dans la bibliothèque. La couverture du PDF se règle dans le projet.":"Shown only in the library. The PDF cover is set in the project.","Couverture du projet":"Project cover","Aucune image":"No image","Lecture / pause (présentation)":"Play / pause (presentation)","Présenter parcourt les frames en plein écran ; Lecture les enchaîne selon leurs durées, comme une animatique. Exporter PDF ouvre un aperçu : choisissez Léger, Intermédiaire ou Haute qualité, puis téléchargez le document. La mise en page (2, 6 ou 12 frames par page) se règle dans le panneau Projet.":"Present steps through the frames in full screen; Play runs them on their durations, like an animatic. Export PDF opens a preview: choose Light, Balanced or High quality, then download the document. The layout (2, 6 or 12 frames per page) is set in the Project panel.","Écrivez l’action et la voix off, puis indiquez le type de plan et la durée de chaque frame : la durée totale s’affiche au-dessus de la planche. Le sélecteur de la barre d’outils change toutes les frames. Les cases permettent de déplacer, dupliquer ou supprimer une sélection. Croquis ouvre le carnet de dessin.":"Write the action and the voiceover, then set the shot type and the duration of each frame: the running time shows above the board. The toolbar switch changes every frame. The checkboxes let you move, duplicate or delete a selection. Sketch opens the sketchbook.","Mise en page":"Layout","Suite en fin de document.":"Continued at the end.","{0} par page · planche contact":"{0} per page · contact sheet","{0} par page · planche":"{0} per page · board","{0} par page · grandes images":"{0} per page · large images","Lire la séquence (Espace)":"Play the sequence (Space)","← → pour naviguer · Espace lecture · F plein écran · Échap pour fermer":"← → to navigate · Space to play · F full screen · Esc to close","Pause":"Pause","Lecture":"Play","Durée":"Duration","Packshot":"Packshot","Plan produit":"Product shot","Très gros plan":"Extreme close-up","Travelling avant":"Dolly in","Plan large":"Wide shot","Plan frame {0} invalide":"Invalid shot on frame {0}","Durée frame {0} invalide":"Invalid duration on frame {0}","Modification de la durée":"Duration edit","Modification du plan":"Shot edit","Durée en secondes":"Duration in seconds","Type de plan":"Shot type","Plan":"Shot","Une planche plus fluide grâce à des aperçus légers, des transitions animées et un PDF redessiné.":"A smoother board thanks to light previews, animated transitions and a redesigned PDF.","Action":"Action","Client":"Client","Version":"Version"," (suite)":" (continued)","Notes complémentaires":"Additional notes","Fin":"End","Projets":"Projects","Projet":"Project","projets":"projects","Tous les projets":"All projects","Archivés":"Archived","Corbeille":"Trash","Nouveau projet":"New project","Nouveau storyboard":"New storyboard","2 frames par page":"2 frames per page","3 frames par page":"3 frames per page","Nom du projet":"Project name","Nom du projet · A–Z":"Project name · A–Z","Nom du client":"Client name","Client · A–Z":"Client · A–Z","Modifiés récemment":"Recently modified","Créés récemment":"Recently created","Rechercher un projet ou un client…":"Search projects or clients…","Rechercher un projet":"Search projects","Trier les projets":"Sort projects","Importer":"Import","Importer des images":"Import images","Importer les pages":"Import pages","Importer une image pour la frame {0}":"Import an image for frame {0}","Copie du projet":"Project copy","Exporter une copie":"Export a copy","Copie de sécurité":"Backup copy","Copie exportée":"Copy exported","Votre copie de sécurité":"Backup copy","ESPACE DE TRAVAIL":"WORKSPACE","Espace de travail":"Workspace","Espace personnel":"Personal workspace","Guide du studio":"Studio guide","Guide":"Help","Version 1.2 · Hors ligne":"Version 1.2 · Offline","Apparence sombre":"Dark mode","Apparence claire":"Light mode","Activer l’apparence claire":"Switch to light mode","Activer l’apparence sombre":"Switch to dark mode","Changer l’apparence":"Change appearance","Aucun projet":"No projects","Aucun projet archivé":"No archived projects","Corbeille vide":"Trash is empty","Aucun projet trouvé":"No projects found","Essayez un autre nom.":"Try another name.","Effacer la recherche":"Clear search","Créez un projet ou importez un fichier .storyboard.json.":"Create a project or import a .storyboard.json file.","Vous pouvez restaurer un projet à tout moment.":"You can restore a project at any time.","Aucune suppression automatique.":"Nothing is deleted automatically.","Vos projets restent dans ce navigateur. Exportez une copie .storyboard.json pour les conserver ou les partager.":"Projects are stored in this browser. Export a .storyboard.json copy to keep or share them.","Retour aux projets":"Back to projects","Storyboard / Projet":"Storyboard / Project","Sans titre":"Untitled","Sauvegardé":"Saved","Sauvegarde…":"Saving…","Sauvegarder":"Save","Annuler":"Undo","Annuler (⌘Z)":"Undo (⌘Z)","Rétablir":"Redo","Rétablir (⇧⌘Z)":"Redo (⇧⌘Z)","Annuler / rétablir":"Undo / redo","Télécharger le projet avec ses images pour le partager ou le sauvegarder":"Download a copy including all project images","Exporter PDF":"Export PDF","Exporter le PDF":"Export PDF","Ajouter une frame":"Add frame","Ajouter des frames":"Add frames","Nouvelle frame":"New frame","Croquis":"Sketch","✎ Croquis":"✎ Sketch","Modifier le croquis":"Edit sketch","Affichage":"View","Grille":"Grid","Liste":"List","Vue grille":"Grid view","Vue liste":"List view","Taille":"Size","Taille des frames":"Frame size","Présenter":"Present","Présenter la séquence":"Present sequence","Notes de toutes les frames":"Notes for all frames","Afficher les actions de toutes les frames":"Show actions for all frames","Afficher les voix off de toutes les frames":"Show voiceovers for all frames","Voix off":"Voiceover","Voix":"Voice","Naviguer entre les frames":"Navigate frames","SÉQUENCE":"SEQUENCE","Séquence":"Sequence","Aucune frame":"No frames","Glissez vos images ici ou commencez avec une frame vide.":"Drop images here or start with an empty frame.","PNG, JPG, WebP, SVG ou PDF multipage":"PNG, JPG, WebP, SVG or multipage PDF","Exporter mes modifications":"Export my changes","Recharger la version enregistrée":"Reload saved version","Tout sélectionner":"Select all","Tout désélectionner":"Deselect all","Désélectionner":"Deselect","Désélectionner (Échap)":"Deselect (Esc)","Actions sur la sélection":"Selection actions","Déplacer…":"Move…","Déplacer":"Move","Déplacer la sélection":"Move selection","Déplacer la frame":"Move frame","Dupliquer":"Duplicate","Supprimer":"Delete","Réglages du projet":"Project settings","Fermer les réglages":"Close settings","Informations du projet":"Project information","Statut":"Status","En préparation":"Draft","À présenter":"For review","Validé":"Approved","Exportez un fichier projet avec vos images et vos textes.":"Export a project file with your images and notes.","Format des frames":"Frame format","PDF A4 paysage · 2 frames par page":"A4 landscape PDF · 2 frames per page","PDF A4 paysage · {0} frames par page":"A4 landscape PDF · {0} frames per page","A4 paysage · {0} frames par page":"A4 landscape · {0} frames per page","Première de couverture":"Front cover","Quatrième de couverture":"Back cover","Client et version en pied de page":"Client and version in footer","Couvertures du PDF":"PDF covers","PAR":"BY","Par défaut":"Default","DÉFAUT":"DEFAULT","Rétablir la couverture par défaut":"Restore default cover","Rétablir la quatrième de couverture par défaut":"Restore default back cover","A4 paysage recommandé. Un PDF utilise sa première page.":"A4 landscape recommended. PDF covers use the first page.","Lien Figma":"Figma link","Ouvrir le lien Figma":"Open Figma link","Dans ce storyboard":"In this storyboard","Raccourcis":"Shortcuts","Importez, annotez, exportez.":"Import, annotate, export.","Entrer dans le studio":"Open studio","Vos projets sont enregistrés dans ce navigateur. Une copie exportée permet de les conserver ailleurs.":"Projects are saved in this browser. Export a copy to keep them elsewhere.","Quelles pages importer ?":"Which pages do you want to import?","Pages à importer":"Pages to import","Toutes les pages":"All pages","Exemple : 1–4, 7, 9. Une page devient une frame. L’ordre du PDF est conservé.":"Example: 1–4, 7, 9. Each page becomes a frame, in PDF order.","Exemple : 1–4, 7, 9. Les pages sont importées dans l’ordre du PDF.":"Example: 1–4, 7, 9. Pages follow the PDF order.","Annuler l’import":"Cancel import","Les frames sélectionnées restent groupées, dans leur ordre actuel.":"Selected frames stay together in their current order.","Nouvelle position":"New position","Ex. Campagne de lancement":"e.g. Launch campaign","· facultatif":"· optional","Créer le projet":"Create project","Vérification avant export":"Export check","Certains éléments méritent votre attention. Vérifiez ces points avant l’envoi au client.":"Review these issues before sending the document.","Retour au storyboard":"Back to storyboard","Exporter quand même":"Export anyway","Aperçu":"Preview","Aperçu de la frame":"Frame preview","Fermer":"Close","Fermer la présentation":"Close presentation","Frame sans visuel":"Frame without image","← → pour naviguer · Échap pour fermer":"← → to navigate · Esc to close","← Précédente":"← Previous","Suivante →":"Next →","Les bons raccourcis":"Keyboard shortcuts","Les raccourcis de frames s’utilisent hors des champs de texte.":"Frame shortcuts work outside text fields.","Sélectionner une plage":"Select a range","+ clic sur une case":"+ click a checkbox","Échap":"Esc","Espace":"Space","Frame précédente / suivante":"Previous / next frame","Dupliquer la frame":"Duplicate frame","Coller une image":"Paste image","C’est noté":"Got it","Confirmer":"Confirm","Le guide du studio":"Studio guide","Fermer le guide":"Close guide","Rubriques du guide":"Guide sections","Bien démarrer":"Getting started","Vos données":"Your data","À propos":"About","Posez les bases de votre projet":"Create a project","Choisissez un nom et un format 16:9 ou 9:16. Ajoutez le client, la version et un statut dans le panneau Projet.":"Choose a name and a 16:9 or 9:16 format. Add a client, version and status in the Project panel.","Composez votre séquence":"Build your sequence","Importez vos images ou glissez-les sur la planche. PNG, JPG, WebP, SVG et PDF sont acceptés ; choisissez les pages du PDF à importer. Les fichiers numérotés sont rangés dans l’ordre naturel.":"Import or drop PNG, JPG, WebP, SVG or PDF files. Choose PDF pages to import. Numbered files are sorted naturally.","Donnez vos intentions":"Add your notes","Écrivez l’action et la voix off. Le sélecteur de la barre d’outils change toutes les frames. Les cases permettent de déplacer, dupliquer ou supprimer une sélection. Croquis ouvre le carnet de dessin.":"Write actions and voiceovers. The toolbar switches all frames at once. Select checkboxes to move, duplicate or delete a group. Sketch opens the drawing pad.","Présentez, vérifiez, exportez":"Present, review, export","Exporter PDF ouvre un aperçu. Choisissez Léger, Intermédiaire ou Haute qualité, puis téléchargez le document. Présenter parcourt les frames en plein écran.":"Export PDF opens a preview. Choose Small, Medium or High quality, then download. Present shows frames in a full-screen viewer.","« Enregistré ici » : dans ce navigateur":"“Saved here”: in this browser","La sauvegarde automatique conserve votre travail dans le stockage de ce navigateur, sur cet appareil. Elle ne crée pas de compte ni de sauvegarde en ligne. Un autre navigateur, un autre appareil ou l’effacement des données ne retrouvent pas automatiquement ces projets.":"Autosave stores your work in this browser on this device. It does not create an account or an online backup. Other browsers or devices cannot retrieve it automatically, and clearing browser data removes it.","Une copie transportable, avec tout le projet":"A portable copy of the whole project","« Copie du projet » télécharge un fichier .storyboard.json contenant les images, les textes, les couvertures et les informations du projet. Conservez-le avec vos dossiers de production. Le bouton Importer permet de le rouvrir dans le studio.":"“Project copy” downloads a .storyboard.json file with images, notes, covers and project information. Keep it with your production files. Use Import to reopen it.","Archives et corbeille":"Archive and trash","Archivez les projets terminés pour les sortir de votre espace actif. Les projets placés dans la corbeille restent récupérables jusqu’à leur suppression définitive. Les images et textes sont conservés lors d’une restauration.":"Archive finished projects to remove them from your active workspace. Trashed projects can be restored until permanently deleted, including their images and notes.","Deux onglets sur le même projet":"Two tabs editing the same project","Si une autre fenêtre a enregistré une version plus récente, le studio bloque l’écrasement de cette version. Exportez vos modifications puis rechargez le projet pour choisir la version à conserver.":"If another tab saves a newer version, the studio prevents overwriting it. Export your changes, then reload the project to choose which version to keep.","Gardez une copie exportée de vos projets importants, surtout avant de déplacer le fichier HTML ou de nettoyer votre navigateur. Pour les gros projets, privilégiez un navigateur de bureau récent et évitez la navigation privée.":"Keep exported copies of important projects, especially before moving the HTML file or clearing browser data. For large projects, use a recent desktop browser outside private browsing mode.","Un studio autonome pour vos images.":"An offline storyboard studio.","Conçu pour préparer, présenter et transmettre des storyboards. L’éditeur, les polices, l’import PDF et le moteur d’export sont inclus dans ce fichier HTML. Aucun compte n’est nécessaire. Les liens Figma s’ouvrent dans un onglet web.":"Prepare, present and share storyboards. The editor, fonts, PDF import and export engine are included in this HTML file. No account is required. Figma links open in a web tab.","PDF A4 paysage : deux frames horizontales ou trois verticales par page. Les notes longues continuent en fin de document. Les projets v1 à v4 sont importables.":"A4 landscape PDF: two horizontal frames or three vertical frames per page. Long notes continue at the end. Projects from v1 to v4 can be imported.","Les informations client, version et statut servent à votre organisation. Le client et la version peuvent apparaître en pied de page via les réglages PDF. Le statut « Validé » est un repère que vous renseignez vous-même.":"Client, version and status help organize projects. PDF settings can include the client and version in the footer. The Approved status is a label you set manually.","Composants et licences":"Components and licenses","Le studio s’appuie sur les composants libres suivants. Leurs mentions sont conservées ci-dessous.":"The studio uses the following open-source components. Their licenses are included below.","Interface français/anglais, croquis modifiables, trois qualités PDF et affichage global Action / Voix off.":"French/English interface, editable sketches, three PDF quality levels and an Action / Voiceover switch for all frames.","Fermer l’aperçu PDF":"Close PDF preview","Qualité du PDF":"PDF quality","Léger":"Small","Intermédiaire":"Medium","Haute qualité":"High quality","Envoi rapide · 1280 px":"Quick sharing · 1280 px","Équilibré · 1800 px":"Balanced · 1800 px","Détails fins · 2400 px":"Fine detail · 2400 px","Préparation du document…":"Preparing document…","Page du PDF":"PDF page","Exporter malgré ces avertissements":"Export despite these warnings","Page précédente":"Previous page","Page suivante":"Next page","Télécharger le PDF":"Download PDF","Expérimental":"Experimental","Fermer le croquis":"Close sketch","Outils de dessin":"Drawing tools","Crayon":"Pencil","Gomme":"Eraser","Trait":"Line","Flèche":"Arrow","Couleur du trait":"Stroke color","Noir":"Black","Épaisseur":"Width","Épaisseur du trait":"Stroke width","Effacer":"Clear","Zone de dessin à la souris ou au stylet":"Drawing canvas for mouse or pen","Ajouter au storyboard":"Add to storyboard","Mettre à jour la frame":"Update frame","Glisser pour réorganiser":"Drag to reorder","Remplacer l'image":"Replace image","Agrandir":"Enlarge","Retirer l'image":"Remove image","Cliquez ou glissez une image":"Click or drop an image","Description de l'animation…":"Describe the action…","Texte de la voix off…":"Voiceover script…","Action de la frame {0}":"Action for frame {0}","Voix off de la frame {0}":"Voiceover for frame {0}","Déplacer avant (Alt + ←)":"Move earlier (Alt + ←)","Déplacer après (Alt + →)":"Move later (Alt + →)","Déplacer avant":"Move earlier","Déplacer après":"Move later","Supprimer la frame":"Delete frame","Sans visuel source":"No source image","Image à ajouter":"Image needed","Action à écrire":"Action needed","Renseignée":"Complete","Sans action":"No action","Sans image":"No image","Aller à la frame {0}":"Go to frame {0}","Sélectionner la frame {0}":"Select frame {0}","Sans client":"No client","Dernière modification":"Last modified","Ouvrir ":"Open ","Restaurer ":"Restore ","Restaurer le projet":"Restore project","Dupliquer le projet":"Duplicate project","Archiver le projet":"Archive project","Mettre à la corbeille":"Move to trash","Remettre en production":"Unarchive","Supprimer définitivement":"Delete permanently","{0} projet{1}":"{0} project{1}","{0} sélectionnée{1}":"{0} selected","{0} frames · {1} pages PDF · A4 paysage":"{0} frames · {1} PDF pages · A4 landscape","{0} frame{1} · {2} pages PDF avec couvertures · A4 paysage":"{0} frame{1} · {2} PDF pages with covers · A4 landscape","{0} pages · {1} Mo":"{0} pages · {1} MB","Avant la frame {0}{1}":"Before frame {0}{1}","À la fin du storyboard":"At the end","Aucune action renseignée.":"No action notes.","Aucune voix off.":"No voiceover.","Enregistré ici":"Saved here","Enregistré dans ce navigateur":"Saved in this browser","Enregistré dans ce navigateur. Exportez une copie pour une sauvegarde indépendante.":"Saved in this browser. Export a copy for an independent backup.","Aucune copie exportée. Le projet est enregistré uniquement dans ce navigateur.":"No copy exported. This project is stored only in this browser.","Le projet a changé depuis la dernière copie. Exportez une version à jour.":"The project has changed since the last copy. Export an updated version.","Un fichier a été exporté pour cette version. Conservez-le avec vos dossiers de production.":"A copy of this version was exported. Keep it with your production files.","Ajout de frame":"Add frame","Duplication de frame":"Duplicate frame","Suppression de frame":"Delete frame","Déplacement de frame":"Move frame","Modification action":"Edit action","Modification voix off":"Edit voiceover","Remplacement image":"Replace image","Retrait image":"Remove image","Modification du client":"Edit client","Modification de la version":"Edit version","Modification du statut":"Edit status","Modification du format":"Change format","Renommage du projet":"Rename project","Modification lien Figma":"Edit Figma link","Modification couverture":"Edit cover","Modification 4ème de couverture":"Edit back cover","Suppression couverture":"Remove cover","Suppression 4ème de couverture":"Remove back cover","Réglages PDF":"PDF settings","Réorganisation des frames":"Reorder frames","Duplication de la sélection":"Duplicate selection","Suppression de la sélection":"Delete selection","Déplacement de la sélection":"Move selection","Ajout de croquis":"Add sketch","Modification du croquis":"Edit sketch","Restauration de frame":"Restore frame","Import de frames":"Import frames","Mise à jour des visuels":"Update images","Annulé : {0}":"Undone: {0}","Rétabli : {0}":"Redone: {0}","Frame dupliquée":"Frame duplicated","Frame supprimée":"Frame deleted","Frame restaurée":"Frame restored","Copie du projet exportée avec ses images et ses textes":"Project copy exported with images and notes","PDF exporté":"PDF exported","Projet archivé":"Project archived","Projet remis en production":"Project unarchived","Projet placé dans la corbeille":"Project moved to trash","Projet restauré":"Project restored","Projet restauré dans les archives":"Project restored to archive","Projet supprimé définitivement":"Project permanently deleted","Une copie indépendante du projet a été créée":"An independent project copy was created","Supprimer définitivement ce projet ?":"Permanently delete this project?","« {0} » et toutes ses images seront supprimés de ce navigateur. Cette action ne pourra pas être annulée.":"“{0}” and all its images will be removed from this browser. This cannot be undone.","Couverture":"Cover","4ème de couverture":"Back cover","1ère de couv importée":"Front cover imported","4ème de couv importée":"Back cover imported","Couverture par défaut rétablie":"Default cover restored","4ème de couv par défaut rétablie":"Default back cover restored","Image collée dans la frame":"Image pasted into frame","Image collée dans une nouvelle frame":"Image pasted into a new frame","Utilisez Annuler pour remonter l’historique.":"Use Undo to step back through history.","Utilisez Annuler dans le projet d’origine":"Use Undo in the original project","Mettre à jour les visuels ?":"Update images?","{0} image(s) correspondent à des sources existantes. La mise à jour conserve les annotations et l’ordre. Les autres fichiers deviennent de nouvelles frames.":"{0} image(s) match existing sources. Updating preserves notes and order. Other files become new frames.","Mettre à jour":"Update","Import annulé. Aucune frame modifiée.":"Import cancelled. No frames changed.","Import annulé. Les frames existantes sont conservées.":"Import cancelled. Existing frames are unchanged.","Aucune image importée":"No images imported","{0} frame(s) ajoutée(s)":"{0} frame(s) added","{0} frame(s) dupliquée(s)":"{0} frame(s) duplicated","{0} frame(s) déplacée(s)":"{0} frame(s) moved","{0} frame(s) supprimée(s)":"{0} frame(s) deleted","{0} fichier(s) ignoré(s)":"{0} file(s) skipped","{0} visuel(s) mis à jour":"{0} image(s) updated","Fichier {0} / {1}":"File {0} / {1}","Préparation des images…":"Preparing images…","Une page = une frame":"One page = one frame","Remplacement d’une frame":"Replace frame","Indiquez le numéro de la page à utiliser pour cette frame.":"Enter the page number to use for this frame.","Indiquez au moins une page.":"Enter at least one page.","Choisissez une seule page pour remplacer cette frame.":"Choose one page to replace this frame.","Choisissez des pages entre 1 et {0}, dans l’ordre croissant.":"Choose pages between 1 and {0}, in ascending order.","Utilisez des numéros ou des plages : 1-4, 7, 9.":"Use page numbers or ranges: 1-4, 7, 9.","Importez au maximum 2 000 pages à la fois.":"Import up to 2,000 pages at a time.","Un import est déjà en cours":"An import is already running","Import partiel":"Partial import","Les autres visuels ont été importés.":"The other images were imported.","25 Mo maximum par fichier.":"25 MB maximum per file.","Fichier trop volumineux ({0} Mo, max {1} Mo)":"File too large ({0} MB, max {1} MB)","Ce fichier dépasse la limite de 250 Mo":"This file exceeds the 250 MB limit","Cet import dépasse 200 Mo d’images. Aucun changement effectué.":"This import exceeds 200 MB of images. No changes made.","Cet import dépasse 200 Mo d’images. Importez moins de pages à la fois.":"This import exceeds 200 MB of images. Import fewer pages at a time.","Le projet dépasserait 2 000 frames. Aucun changement effectué.":"This would exceed 2,000 frames. No changes made.","2 000 frames maximum par projet":"2,000 frames maximum per project","Un projet peut contenir au maximum 2 000 frames":"A project can contain up to 2,000 frames","La frame de destination a été supprimée":"The target frame was deleted","Projet importé":"Imported project","Fermer le croquis ?":"Close sketch?","Les modifications du croquis ne seront pas conservées.":"Your sketch changes will be discarded.","Fermer sans enregistrer":"Close without saving","Continuer à dessiner":"Keep drawing","Continuer":"Continue","Retour":"Back","Création interrompue":"Creation cancelled","Croquis invalide":"Invalid sketch","Trait de croquis invalide":"Invalid sketch stroke","Croquis trop complexe":"Sketch is too complex","Coordonnées de croquis invalides":"Invalid sketch coordinates","Image du croquis manquante":"Sketch image is missing","Impossible de préparer le croquis":"Could not prepare the sketch","Ajoutez au moins une frame avant d’exporter.":"Add at least one frame before exporting.","Composition {0} / {1}":"Composing {0} / {1}","NOTES COMPLÉMENTAIRES":"ADDITIONAL NOTES","Suite : notes en fin de document.":"Continued in the notes at the end."," (SUITE)":" (CONTINUED)","F I N":"T H E  E N D","Page {0} du PDF":"PDF page {0}","Images illisibles : frames ":"Unreadable images: frames ","Sans image : frames ":"No image: frames ","{0} : caractères remplacés par « ? » ({1}).":"{0}: characters replaced with “?” ({1}).","Images à ajouter":"Images needed","Images illisibles":"Unreadable images","Voir la première frame concernée":"Go to the first affected frame","Frames {1}. Elles apparaîtront sans visuel.":"Frames {1}. They will appear without an image.","Caractères absents de la police PDF : {1}. Ils seront remplacés par « ? ». Corrigez-les dans vos notes si nécessaire.":"Characters missing from the PDF font: {1}. They will be replaced with “?”. Edit your notes if needed.","à l'instant":"just now","il y a {0} min":"{0} min ago","il y a 1 heure":"1 hour ago","il y a {0} h":"{0} h ago","Recharger le projet enregistré ?":"Reload saved project?","Les modifications encore présentes dans cet onglet seront remplacées. Exportez une copie avant de continuer si vous souhaitez les conserver.":"Changes in this tab will be replaced. Export a copy first if you want to keep them.","Recharger le projet":"Reload project","Ce projet a changé dans un autre onglet. Exportez vos modifications avant de recharger la version enregistrée.":"This project changed in another tab. Export your changes before reloading the saved version.","La sauvegarde dans ce navigateur a échoué. Exportez une copie pour conserver vos modifications, puis vérifiez l’espace disponible.":"Saving in this browser failed. Export a copy to keep your changes, then check available storage.","Erreur sauvegarde · cliquer pour réessayer":"Save failed · click to retry","Erreur de sauvegarde":"Save error","Sauvegarde impossible — le projet reste ouvert":"Could not save — project remains open","Sauvegarde rétablie":"Saving restored","Nouvel échec de sauvegarde":"Saving failed again","Fichier projet invalide (frames manquantes)":"Invalid project file (missing frames)","Version de projet invalide":"Invalid project version","Ce projet utilise un format plus récent (v{0})":"This project uses a newer format (v{0})","Frame invalide dans le fichier projet":"Invalid frame in project file","Ratio de projet invalide":"Invalid project ratio","Nom de projet invalide":"Invalid project name","Lien Figma invalide":"Invalid Figma link","Information projet invalide : ":"Invalid project information: ","Statut invalide":"Invalid status","Réglages PDF invalides":"Invalid PDF settings","Option PDF invalide : ":"Invalid PDF option: ","Qualité PDF invalide":"Invalid PDF quality","Frame {0} invalide":"Invalid frame {0}","Description frame {0} invalide":"Invalid description for frame {0}","Voix off frame {0} invalide":"Invalid voiceover for frame {0}","Nom de source frame {0} invalide":"Invalid source name for frame {0}","Texte trop long : frame {0} (50 000 caractères maximum)":"Text too long: frame {0} (50,000 characters maximum)","{0} : image intégrée invalide ou format non pris en charge.":"{0}: invalid embedded image or unsupported format.","{0} dépasse 25 Mo.":"{0} exceeds 25 MB.","Ce projet n’existe plus":"This project no longer exists","Fermez les autres onglets du studio pour terminer la mise à jour.":"Close other studio tabs to finish the update.","Impossible de lire les projets. Autorisez le stockage de ce navigateur.":"Could not read projects. Allow storage in this browser.","Le moteur PDF est indisponible. Téléchargez à nouveau le fichier complet du studio.":"The PDF engine is unavailable. Download the complete studio file again.","Impossible de charger le moteur PDF intégré":"Could not load the embedded PDF engine","PDF.js introuvable après chargement":"PDF.js could not be found after loading","Impossible de générer l'image":"Could not generate image","Image impossible à convertir":"Could not convert image","Image illisible":"Unreadable image","Image trop grande (60 mégapixels maximum)":"Image too large (60 megapixels maximum)","Dimensions trop grandes ou invalides (60 mégapixels maximum).":"Invalid or oversized image dimensions (60 megapixels maximum).","Dimensions de page invalides.":"Invalid page dimensions.","SVG invalide.":"Invalid SVG.","Ce SVG utilise une ressource externe. Incorporez-la ou exportez en PNG.":"This SVG uses an external resource. Embed it or export as PNG.","Exportez ce SVG sans script ni contenu HTML.":"Export this SVG without scripts or HTML content.","Format non pris en charge":"Unsupported format","Conversion impossible":"Conversion failed","PDF protégé par mot de passe. Exportez une copie accessible.":"Password-protected PDF. Export an unlocked copy.","Colle d'abord un lien Figma":"Paste a Figma link first","Lien invalide":"Invalid link","Action impossible : ":"Action failed: ","Collage impossible : ":"Paste failed: ","Création impossible : ":"Creation failed: ","Erreur export projet : ":"Project export failed: ","Fichier projet invalide : ":"Invalid project file: ","Import impossible : ":"Import failed: ","Ouverture impossible : ":"Could not open: ","Aperçu indisponible : ":"Preview unavailable: ","Page indisponible : ":"Page unavailable: ","Tout commence par une sensation.":"It all starts with a feeling."};
Object.assign(EN,{"Annuler le dernier trait":"Undo last stroke","Annuler le dernier trait (⌘Z)":"Undo last stroke (⌘Z)","Rétablir le trait":"Redo stroke","Rétablir le trait (⇧⌘Z)":"Redo stroke (⇧⌘Z)","Tout effacer":"Clear all","Plein écran":"Fullscreen","Quitter le plein écran":"Exit fullscreen","Plein écran (F)":"Fullscreen (F)","Plein écran (présentation)":"Fullscreen (presentation)","Plein écran indisponible dans ce navigateur":"Fullscreen is not available in this browser","← → pour naviguer · F plein écran · Échap pour fermer":"← → to navigate · F fullscreen · Esc to close","Réduire la séquence":"Collapse sequence","Afficher la séquence":"Show sequence","Largeur de la séquence":"Sequence width","Glisser pour redimensionner · Flèches gauche/droite · Double-clic pour réinitialiser":"Drag to resize · Left/right arrows · Double-click to reset","{0} pixels":"{0} pixels"});
// A saved choice wins; otherwise follow the browser (French browsers get French, everyone else English).
let uiLanguage=(()=>{
  let saved=null;try{saved=localStorage.getItem('storyboard-language');}catch(_){}
  if(saved==='en'||saved==='fr')return saved;
  const preferred=(navigator.languages&&navigator.languages[0])||navigator.language||'fr';
  return /^fr\b/i.test(preferred)?'fr':'en';
})();
function tr(source,...values){const text=uiLanguage==='en'?(EN[source]??source):source;return text.replace(/\{(\d+)\}/g,(match,i)=>i<values.length?String(values[i]):match);}
const staticTranslations=[];
function initLanguage(){
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node=walker.currentNode,el=node.parentElement;
    if(!el || el.closest('script,style,svg,[data-language-toggle],#save-indicator,#editor-project-context,#home-section-label,#home-heading,#project-total-label,#backup-title,#backup-description'))continue;
    const source=node.textContent.trim().replace(/\s+/g,' ');if(EN[source])staticTranslations.push({node,source,leading:node.textContent.match(/^\s*/)[0],trailing:node.textContent.match(/\s*$/)[0]});
  }
  for(const el of document.querySelectorAll('*'))for(const attr of ['title','aria-label','placeholder','alt']){const source=el.getAttribute(attr);if(source && EN[source])staticTranslations.push({node:el,attr,source});}
  applyStaticLanguage();
}
function applyStaticLanguage(){
  document.documentElement.lang=uiLanguage;DEFAULT_PROJECT_NAME=tr('Sans titre');
  for(const item of staticTranslations){if(!item.node.isConnected)continue;if(item.attr)item.node.setAttribute(item.attr,tr(item.source));else {const el=item.node.parentElement;const cancel=item.source==='Annuler'&&el?.closest('[id$="-cancel"],#cancel-frame-import');item.node.textContent=item.leading+(cancel&&uiLanguage==='en'?'Cancel':tr(item.source))+item.trailing;}}
  document.querySelectorAll('[data-language-toggle]').forEach(button=>{button.innerHTML=uiLanguage==='en'?'<span>FR /</span><strong>EN</strong>':'<strong>FR</strong><span>/ EN</span>';button.setAttribute('aria-label',uiLanguage==='en'?'Passer en français':'Switch to English');button.setAttribute('title',uiLanguage==='en'?'Passer en français':'Switch to English');});
}
function setLanguage(language){
  closeHomeMenu();document.activeElement?.blur();uiLanguage=language==='en'?'en':'fr';storePreference('storyboard-language',uiLanguage);applyStaticLanguage();syncSequenceLabels();
  applyTheme(document.documentElement.dataset.theme);if(isEditorOpen()){renderFrames();initSortable();setWorkspaceMode(workspaceMode);syncGlobalNoteMode();updateHistoryButtons();updateSaveIndicator();}else renderProductGallery();
}
function bindLanguageEvents(){document.querySelectorAll('[data-language-toggle]').forEach(button=>button.addEventListener('click',()=>setLanguage(uiLanguage==='en'?'fr':'en')));}


// ══════════════════════════════════════════════════════════
// STORYBOARD STUDIO — Standalone single-file app
// ══════════════════════════════════════════════════════════

// ── Constants ──────────────────────────────────────────────
const DB_NAME = 'StoryboardStudio';
const DB_VERSION = 3;
const FORMAT_VERSION = 5;
const DEFAULT_RATIO = '16/9';
const HISTORY_LIMIT = 60;
let DEFAULT_PROJECT_NAME = tr("Sans titre");

const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/svg+xml', 'application/pdf'];
const ACCEPTED_EXT = ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.pdf'];
const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25 MB garde-fou (évite les canvas qui font crasher l'onglet)

const PDF_MAX_PX = 1280;
const PDF_JPEG_QUALITY = 0.82;
const PDF_JS_CDN = '@@datajs:vendor/pdf.min.js@@';
const PDF_JS_WORKER = URL.createObjectURL(new Blob([Uint8Array.from(atob('@@b64:vendor/pdf.worker.min.js@@'),c=>c.charCodeAt(0))],{type:'application/javascript'}));

// PDF geometry, in points (A4 landscape). The page uses the app's own voice:
// Inter, light numerals, grey labels, hairlines.
const PAGE_W = 842;
const PAGE_H = 595;
const PDF_MARGIN = 36;
const PDF_GUTTER = 24;
const PDF_FOOTER = 22;
const PDF_TEXT_SIZE = 9;
const PDF_LINE = 12.5;
const PDF_LABEL_SIZE = 7.5;
const PDF_LABEL_W = 46;
const PDF_ROW_PAD = 8;

// ── State ──────────────────────────────────────────────────
let currentProject = null;
let frames = [];
let sortable = null;
let saveTimeout = null;
let hasPendingSave = false;
let dirtyRevision = 0;
let savedRevision = 0;
let saveInFlight = null;
let saveFailed = null;
let loadToken = 0;
let selectedFrameId = null;
let undoStack = [];
let redoStack = [];
const textEditSnapshots = new Map();
const objectUrls = new Map(); // frameId → objectURL
// frameId → the image Blob storage currently holds for it. An image is written
// again only when it differs, so undo and redo no longer re-save every image.
let storedImages = new Map();
// Shot timing: seconds with one decimal, at most an hour per frame.
function parseDuration(value) {
  if (typeof value !== 'number') {
    const text = String(value ?? '').trim().replace(',', '.').replace(/\s*s$/i, '');
    if (!text) return null;
    const clock = text.match(/^(\d+):(\d{1,2}(?:\.\d+)?)$/);
    value = clock ? Number(clock[1]) * 60 + Number(clock[2]) : Number(text);
  }
  return Number.isFinite(value) && value > 0 ? Math.min(3600, Math.round(value * 10) / 10) : null;
}
function formatSeconds(value) { return value ? String(value).replace('.', uiLanguage === 'en' ? '.' : ',') : ''; }
function formatRuntime(seconds) { const total = Math.round(seconds); return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`; }
function totalRuntime(list = frames) { return list.reduce((sum, f) => sum + (f.duration || 0), 0); }
function cleanShot(value) { return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, 40); }

// "1 frame ajoutée", "3 frames ajoutées": the count picks the form, never "(s)".
function plural(n, one, many) { return tr(n === 1 ? one : many, n); }
function rememberStoredImages(savedFrames) { storedImages = new Map(savedFrames.filter(f => f.imageBlob).map(f => [f.id, f.imageBlob])); }
function refreshImageDirtiness() { for (const f of frames) f.imageDirty = !!f.imageBlob && storedImages.get(f.id) !== f.imageBlob; }

// ══════════════════════════════════════════════════════════
// DB — IndexedDB wrapper
// ══════════════════════════════════════════════════════════
let _db = null;

function openDB() {
 if (_db) return Promise.resolve(_db);
 if (homeDbOpening) return homeDbOpening;
 homeDbOpening = new Promise((resolve,reject) => {
  const req=indexedDB.open(DB_NAME,DB_VERSION);
  req.onupgradeneeded=e=>{
   const db=e.target.result;
   if(!db.objectStoreNames.contains('projects'))db.createObjectStore('projects',{keyPath:'id'});
   if(!db.objectStoreNames.contains('frames')){const store=db.createObjectStore('frames',{keyPath:'id'});store.createIndex('projectId','projectId');store.createIndex('order','order');}
   if(!db.objectStoreNames.contains('images'))db.createObjectStore('images',{keyPath:'frameId'});
   if(!db.objectStoreNames.contains('folders'))db.createObjectStore('folders',{keyPath:'id'});
  };
  req.onsuccess=e=>{_db=e.target.result;_db.onversionchange=()=>{_db.close();_db=null;};homeDbOpening=null;resolve(_db);};
  req.onblocked=()=>showToast(tr('Fermez les autres onglets du studio pour terminer la mise à jour.'));
  req.onerror=()=>{homeDbOpening=null;reject(req.error);};
 });
 return homeDbOpening;
}

function getAll(store, indexName, value) {
  return openDB().then(db => new Promise((resolve, reject) => {
    const t = db.transaction(store, 'readonly');
    const s = t.objectStore(store);
    const req = indexName ? s.index(indexName).getAll(value) : s.getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }));
}

function getOne(store, key) {
  return openDB().then(db => new Promise((resolve, reject) => {
    const t = db.transaction(store, 'readonly');
    const req = t.objectStore(store).get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }));
}

async function getAllProjects() {
  const all = await getAll('projects');
  return all.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}

async function getProject(id) { return getOne('projects', id); }

// Une seule transaction pour frames + images
async function getFrames(projectId) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const t = db.transaction(['frames', 'images'], 'readonly');
    const frameStore = t.objectStore('frames');
    const imageStore = t.objectStore('images');
    const req = frameStore.index('projectId').getAll(projectId);
    req.onsuccess = () => {
      const list = req.result.sort((a, b) => a.order - b.order);
      if (list.length === 0) { resolve([]); return; }
      const results = new Array(list.length);
      let pending = list.length;
      let failed = false;
      list.forEach((frame, i) => {
        const imgReq = imageStore.get(frame.id);
        imgReq.onsuccess = () => {
          results[i] = { ...frame, image: imgReq.result ?? null };
          if (--pending === 0 && !failed) resolve(results);
        };
        imgReq.onerror = () => {
          if (!failed) { failed = true; reject(imgReq.error); }
        };
      });
    };
    req.onerror = () => reject(req.error);
  });
}

async function createProject(name = DEFAULT_PROJECT_NAME, frameRatio = DEFAULT_RATIO) {
  const id = createLocalId();
  const now = Date.now();
  const project = {
    id, name,
    folderId:homeFolders.some(folder=>folder.id===homeFolderId)?homeFolderId:null,
    frameRatio,
    figmaLink: '', client: '', revision: 'V1', status: 'draft', contentRevision: 0, storeRevision: 0,
    updatedAt: now,
    createdAt: now,
  };
  const db = await openDB();
  await new Promise((res, rej) => {
    const t = db.transaction('projects', 'readwrite');
    const req = t.objectStore('projects').add(project);
    t.oncomplete = res;
    t.onabort = () => rej(t.error || new Error(tr("Création interrompue")));
    t.onerror = () => rej(t.error);
    req.onerror = () => rej(req.error);
  });
  return project;
}

function serializeProject(project, updatedAt = Date.now()) {
  return {
    id: project.id,
    folderId: project.folderId || null,
    thumbnailBlob: project.thumbnailBlob || null,
    thumbnailMimeType: project.thumbnailMimeType || null,
    thumbnailPosition: normalizeHomePosition(project.thumbnailPosition),
    name: project.name || DEFAULT_PROJECT_NAME,
    client: project.client || '', revision: project.revision || 'V1', status: project.status || 'draft',
    archivedAt: project.archivedAt || null, trashedAt: project.trashedAt || null, isDemo: !!project.isDemo,
    contentRevision: project.contentRevision || 0, storeRevision: project.storeRevision || 0,
    coverBlob: project.coverBlob || null,
    coverMimeType: project.coverMimeType || null,
    backCoverBlob: project.backCoverBlob || null,
    backCoverMimeType: project.backCoverMimeType || null,
    frameRatio: project.frameRatio || DEFAULT_RATIO,
    pdfSettings: normalizePdfSettings(project.pdfSettings),
    figmaLink: project.figmaLink || '',
    createdAt: project.createdAt || updatedAt,
    updatedAt,
  };
}

// saveProject : ne réécrit un blob image que si frame.imageDirty === true
async function saveProject(project, frameList) {
  const db = await openDB();
  const now = Date.now();
  let nextStoreRevision = project.storeRevision || 0;
  await new Promise((resolve, reject) => {
    const t = db.transaction(['projects', 'frames', 'images'], 'readwrite');
    let conflict = null;
    t.oncomplete = resolve;
    t.onerror = () => reject(conflict || t.error);
    t.onabort = () => reject(conflict || t.error || new Error('Transaction aborted'));

    const projectStore = t.objectStore('projects');
    const existing = projectStore.get(project.id);
    existing.onsuccess = () => {
      if (!existing.result || (existing.result.storeRevision || 0) !== (project.storeRevision || 0)) {
        conflict = new Error(tr("Ce projet a changé dans un autre onglet. Exportez vos modifications avant de recharger la version enregistrée."));
        conflict.code = 'PROJECT_CONFLICT'; t.abort(); return;
      }
      nextStoreRevision = (existing.result.storeRevision || 0) + 1;
      projectStore.put({ ...serializeProject(project, now), storeRevision: nextStoreRevision });
    };
    existing.onerror = () => reject(existing.error);

    const frameStore = t.objectStore('frames');
    const imageStore = t.objectStore('images');
    const newIds = new Set(frameList.map(f => f.id));

    const req = frameStore.index('projectId').getAll(project.id);
    req.onsuccess = () => {
      // Clean orphans
      for (const ef of req.result) {
        if (!newIds.has(ef.id)) {
          frameStore.delete(ef.id);
          imageStore.delete(ef.id);
        }
      }
      for (let i = 0; i < frameList.length; i++) {
        const frame = frameList[i];
        frameStore.put({
          id: frame.id,
          projectId: project.id,
          order: i,
          stableRef: frame.stableRef || frame.id,
          sourceFilename: frame.sourceFilename || '',
          description: frame.description ?? '',
          voiceover: frame.voiceover ?? '',
          duration: parseDuration(frame.duration),
          shot: cleanShot(frame.shot),
      sketch: cloneSketch(frame.sketch),
        });
        if (frame.imageBlob && frame.imageDirty) {
          imageStore.put({
            frameId: frame.id,
            blob: frame.imageBlob,
            mimeType: frame.imageMimeType ?? 'image/jpeg',
          });
        } else if (!frame.imageBlob) {
          imageStore.delete(frame.id);
        }
      }
    };
    req.onerror = () => reject(conflict || req.error);
  });
  project.storeRevision = nextStoreRevision;
  project.updatedAt = now;
}

async function deleteProject(id) {
  const db = await openDB();
  const frameIds = await new Promise((resolve, reject) => {
    const t = db.transaction('frames', 'readonly');
    const req = t.objectStore('frames').index('projectId').getAll(id);
    req.onsuccess = () => resolve(req.result.map(f => f.id));
    req.onerror = () => reject(req.error);
  });
  await new Promise((resolve, reject) => {
    const t = db.transaction(['projects', 'frames', 'images'], 'readwrite');
    t.oncomplete = resolve;
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error || new Error('Transaction aborted'));
    for (const fid of frameIds) {
      t.objectStore('frames').delete(fid);
      t.objectStore('images').delete(fid);
    }
    t.objectStore('projects').delete(id);
  });
}

// ══════════════════════════════════════════════════════════
// IMAGE UTILS
// ══════════════════════════════════════════════════════════
let pdfjsLib = null;
let pdfjsLoadPromise = null;

async function getPdfJs() {
  if (pdfjsLib) return pdfjsLib;
  if (pdfjsLoadPromise) return pdfjsLoadPromise;
  pdfjsLoadPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = PDF_JS_CDN;
    s.onload = () => {
      if (!window.pdfjsLib) { reject(new Error(tr("PDF.js introuvable après chargement"))); return; }
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDF_JS_WORKER;
      pdfjsLib = window.pdfjsLib;
      resolve(pdfjsLib);
    };
    s.onerror = () => reject(new Error(tr("Impossible de charger le moteur PDF intégré")));
    document.head.appendChild(s);
  });
  try { return await pdfjsLoadPromise; }
  catch (err) { pdfjsLoadPromise = null; throw err; }
}

function isAcceptedFile(file) {
  const ext = '.' + file.name.split('.').pop().toLowerCase();
  return ACCEPTED_TYPES.includes(file.type) || ACCEPTED_EXT.includes(ext);
}

async function fileToImageBlob(file) {
  if (file.size > MAX_FILE_SIZE) {
    throw new Error(tr("Fichier trop volumineux ({0} Mo, max {1} Mo)",Math.round(file.size/1024/1024),Math.round(MAX_FILE_SIZE/1024/1024)));
  }
  const ext = '.' + file.name.split('.').pop().toLowerCase();

  if (file.type === 'application/pdf' || ext === '.pdf') {
    return pdfToImageBlob(file);
  }
  if (file.type === 'image/svg+xml' || ext === '.svg') {
    return svgToRasterBlob(file);
  }
  const url = URL.createObjectURL(file);
  try {
    const image = await loadImage(url);
    if (image.naturalWidth * image.naturalHeight > 60000000) throw new Error(tr("Image trop grande (60 mégapixels maximum)"));
  } finally { URL.revokeObjectURL(url); }
  return { blob: file, mimeType: file.type || (['.jpg','.jpeg'].includes(ext) ? 'image/jpeg' : ext === '.webp' ? 'image/webp' : 'image/png') };
}

async function fileToPdfSafeCoverBlob(file) {
  const data = await fileToImageBlob(file);
  if (data.mimeType === 'image/jpeg' || data.mimeType === 'image/jpg' || data.mimeType === 'image/png') return data;
  const { bytes, mimeType } = await rasterizeForPdf(data.blob, data.mimeType);
  return { blob: new Blob([bytes], { type: mimeType }), mimeType };
}



function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(tr("Image illisible")));
    img.src = src;
  });
}

function canvasToJpegBlob(canvas, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error(tr("Impossible de générer l'image")));
    }, 'image/jpeg', quality);
  });
}

function blobToObjectUrl(blob) { return URL.createObjectURL(blob); }

async function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error('FileReader error'));
    reader.readAsDataURL(blob);
  });
}

// Fast-path : si le blob est déjà un JPEG < MAX_PX, on l'utilise tel quel (pas de recompression)


// ══════════════════════════════════════════════════════════
// DISPLAY PREVIEWS
// The board, the sequence list and the library never paint the original
// files: a 4K frame costs 33 MB of memory per copy and is resampled on every
// repaint, which is what makes scrolling and motion stutter. Each image gets
// one light preview, built off the main path and kept in its own small
// database so reopening a project is instant. Originals stay untouched for
// the full view, the presentation, the sketch editor and the PDF.
// ══════════════════════════════════════════════════════════
const PREVIEW_MAX_PX = 1280;       // longest side of a preview
const PREVIEW_SKIP_BELOW = 1600;   // sources this small are shown as they are
const PREVIEW_DB = 'StoryboardStudioPreviews';
let previewCache = new WeakMap();  // source Blob → { done, url, blob, promise }
let previewUrls = new Set();       // released when the project closes
let previewSession = 0;
const previewPersisted = new Set();
const previewQueue = [];
let previewRunning = 0;
let previewDbPromise = null;

// The preview database is a cache: if it cannot open, the app works without it.
function openPreviewDb() {
  if (!previewDbPromise) previewDbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(PREVIEW_DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore('previews', { keyPath:'frameId' });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('blocked'));
  }).catch(() => null);
  return previewDbPromise;
}

async function readStoredPreviews(frameIds) {
  const found = new Map();
  const db = await openPreviewDb();
  if (!db || !frameIds.length) return found;
  await new Promise(resolve => {
    const t = db.transaction('previews', 'readonly'), store = t.objectStore('previews');
    for (const id of frameIds) { const req = store.get(id); req.onsuccess = () => { if (req.result) found.set(id, req.result); }; }
    t.oncomplete = t.onerror = t.onabort = resolve;
  });
  return found;
}

async function writeStoredPreview(frameId, sourceBlob, previewBlob) {
  const db = await openPreviewDb();
  if (!db) return;
  try { db.transaction('previews', 'readwrite').objectStore('previews').put({ frameId, sourceSize:sourceBlob.size, blob:previewBlob || null }); } catch (_) {}
}

// Previews of frames that no longer exist are dropped, a little after start-up.
async function sweepStoredPreviews() {
  try {
    const [cache, main] = await Promise.all([openPreviewDb(), openDB()]);
    if (!cache) return;
    const keysOf = (db, name) => new Promise((resolve, reject) => { const req = db.transaction(name, 'readonly').objectStore(name).getAllKeys(); req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error); });
    const [stored, live] = await Promise.all([keysOf(cache, 'previews'), keysOf(main, 'frames')]);
    const alive = new Set(live), orphans = stored.filter(id => !alive.has(id));
    if (!orphans.length) return;
    const store = cache.transaction('previews', 'readwrite').objectStore('previews');
    for (const id of orphans) store.delete(id);
  } catch (_) {}
}

// Returns a smaller copy, or null when the source is already light enough.
async function buildPreview(blob) {
  const bitmap = await createImageBitmap(blob);
  try {
    const longest = Math.max(bitmap.width, bitmap.height);
    if (longest <= PREVIEW_SKIP_BELOW) return null;
    const scale = PREVIEW_MAX_PX / longest;
    const width = Math.max(1, Math.round(bitmap.width * scale)), height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(width, height) : Object.assign(document.createElement('canvas'), { width, height });
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bitmap, 0, 0, width, height);
    return canvas.convertToBlob ? await canvas.convertToBlob({ type:'image/webp', quality:.86 }) : await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', .86));
  } finally { bitmap.close(); }
}

function trackPreviewUrl(blob) { const url = URL.createObjectURL(blob); previewUrls.add(url); return url; }

function requestPreview(blob) {
  let entry = previewCache.get(blob);
  if (!entry) {
    entry = { done:false, url:null, blob:null };
    entry.promise = new Promise(resolve => previewQueue.push({ blob, entry, resolve, session:previewSession }));
    previewCache.set(blob, entry);
    pumpPreviews();
  }
  return entry;
}

// Two at a time: enough to fill a board quickly without holding many decoded originals.
function pumpPreviews() {
  while (previewRunning < 2 && previewQueue.length) {
    const job = previewQueue.shift();
    if (job.session !== previewSession) { job.resolve(job.entry); continue; }
    previewRunning++;
    buildPreview(job.blob).catch(() => null).then(result => {
      previewRunning--;
      if (job.session === previewSession) {
        job.entry.blob = result;
        job.entry.url = result ? trackPreviewUrl(result) : null;
        job.entry.done = true;
      }
      job.resolve(job.entry);
      pumpPreviews();
    });
  }
}

function resetPreviews() {
  previewSession++;
  previewQueue.length = 0;
  for (const url of previewUrls) URL.revokeObjectURL(url);
  previewUrls = new Set();
  previewCache = new WeakMap();
  previewPersisted.clear();
}

// What a frame shows on the board: its preview, the original when it is
// already light, or nothing yet while the preview is being made.
function frameDisplayUrl(frame) {
  if (!frame?.imageBlob) return '';
  const entry = previewCache.get(frame.imageBlob);
  return entry?.done ? (entry.url || frame.objectUrl || '') : '';
}

function showFramePreview(frame) {
  const url = frameDisplayUrl(frame);
  if (!url) return;
  for (const img of [
    frameList.querySelector(`.frame-card[data-frame-id="${CSS.escape(frame.id)}"] .frame-image-area img`),
    document.querySelector(`.navigator-item[data-frame-id="${CSS.escape(frame.id)}"] img`)
  ]) {
    if (!img || img.getAttribute('src') === url) continue;
    img.src = url;
    if (motionOK()) img.animate([{ opacity:0 }, { opacity:1 }], { duration:220, easing:EASE_UI });
  }
}

// Called after each render: asks for the previews that are missing, shows
// them as they arrive and stores them for the next time the project opens.
function requestFramePreviews() {
  const session = previewSession;
  for (const frame of frames) {
    if (!frame.imageBlob) continue;
    const blob = frame.imageBlob, entry = requestPreview(blob);
    const settle = () => {
      if (session !== previewSession || !entry.done) return;
      for (const live of frames) {
        if (live.imageBlob !== blob) continue;
        showFramePreview(live);
        if (!previewPersisted.has(live.id)) { previewPersisted.add(live.id); writeStoredPreview(live.id, blob, entry.blob); }
      }
    };
    if (entry.done) settle();
    else if (!entry.waiting) { entry.waiting = true; entry.promise.then(settle); }
  }
}

// Previews stored on an earlier visit are ready before the first paint.
function primeStoredPreviews(frameList, stored) {
  for (const frame of frameList) {
    const record = frame.imageBlob && stored.get(frame.id);
    if (!record || record.sourceSize !== frame.imageBlob.size) continue;
    previewCache.set(frame.imageBlob, { done:true, blob:record.blob || null, url:record.blob ? trackPreviewUrl(record.blob) : null, promise:Promise.resolve() });
    previewPersisted.add(frame.id);
  }
}

// The library cover of a project without its own cover: the first frame's
// preview when there is one, otherwise the original (and a preview for next time).
async function homeFrameCoverBlob(frameId) {
  const [image, stored] = await Promise.all([getOne('images', frameId), readStoredPreviews([frameId])]);
  if (!image?.blob) return null;
  const record = stored.get(frameId);
  if (record && record.sourceSize === image.blob.size) return record.blob || image.blob;
  buildPreview(image.blob).then(preview => writeStoredPreview(frameId, image.blob, preview)).catch(() => {});
  return image.blob;
}

// ══════════════════════════════════════════════════════════
// COVER GENERATION
// ══════════════════════════════════════════════════════════
async function ensureInterLoaded() {
  if (!document.fonts || !document.fonts.load) return;
  try { await Promise.all([document.fonts.load('500 16px Inter'), document.fonts.load('400 16px Inter')]); } catch (_) { /* system fallback */ }
}

// ══════════════════════════════════════════════════════════
// PROJECT IO — JSON export/import
// ══════════════════════════════════════════════════════════
function blobToBase64(blob) {
  return blobToDataUrl(blob);
}

function base64ToBlob(dataUrl) {
  const [header, data] = dataUrl.split(',');
  const mime = header.match(/:(.*?);/)[1];
  const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
  return { blob: new Blob([bytes], { type: mime }), mimeType: mime };
}

async function exportProjectFile(project, frameList) {
  const folders = project.folderId ? await getAll('folders') : [];
  const folderPath = homeFolderPath(folders.find(f => f.id === project.folderId), folders).map(f => f.name);
  const payload = {
    version: FORMAT_VERSION,
    app: 'Storyboard Studio',
    folderName:folderPath.at(-1)||null,
    folderPath:folderPath.length?folderPath:null,
    thumbnailImage:null,
    thumbnailPosition:normalizeHomePosition(project.thumbnailPosition),
    name: project.name,
    client: project.client || '', revision: project.revision || 'V1', status: project.status || 'draft',
    frameRatio: project.frameRatio || DEFAULT_RATIO,
    pdfSettings: normalizePdfSettings(project.pdfSettings),
    figmaLink: project.figmaLink || '',
    exportedAt: new Date().toISOString(),
    coverImage: null,
    backCoverImage: null,
    frames: [],
  };

  if(project.thumbnailBlob)payload.thumbnailImage=await blobToBase64(project.thumbnailBlob);
  if (project.coverBlob) payload.coverImage = await blobToBase64(project.coverBlob);
  if (project.backCoverBlob) payload.backCoverImage = await blobToBase64(project.backCoverBlob);

  for (const frame of frameList) {
    const entry = {
      ref: frame.stableRef || frame.id,
      sourceFilename: frame.sourceFilename || '',
      description: frame.description ?? '',
      voiceover: frame.voiceover ?? '',
      duration: parseDuration(frame.duration),
      shot: cleanShot(frame.shot),
      sketch: cloneSketch(frame.sketch),
      image: null,
    };
    if (frame.imageBlob) entry.image = await blobToBase64(frame.imageBlob);
    payload.frames.push(entry);
  }

  const json = JSON.stringify(payload);
  const blob = new Blob([json], { type: 'application/json' });
  const safeName = (project.name || 'storyboard').replace(/[^\w\s-àâäéèêëïîôùûüçÀÂÄÉÈÊËÏÎÔÙÛÜÇ]/g, '').trim() || 'storyboard';
  downloadBlob(blob, `${safeName}.storyboard.json`);
}

function assertDataUrl(value, label) {
  if (value == null) return;
  if (typeof value !== 'string' || !/^data:image\/(?:png|jpeg|jpg|webp|svg\+xml);base64,[A-Za-z0-9+/]+={0,2}$/i.test(value)) throw new Error(tr("{0} : image intégrée invalide ou format non pris en charge.",label));
  if (value.length > Math.ceil(MAX_FILE_SIZE / 3) * 4 + 128) throw new Error(tr("{0} dépasse 25 Mo.",label));
}


function migrateProjectManifest(raw) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.frames)) {
    throw new Error(tr("Fichier projet invalide (frames manquantes)"));
  }
  const version = Number(raw.version || 1);
  if (!Number.isInteger(version) || version < 1) throw new Error(tr("Version de projet invalide"));
  if (version > FORMAT_VERSION) throw new Error(tr("Ce projet utilise un format plus récent (v{0})",version));

  if (raw.frames.some(f => !f || typeof f !== 'object' || Array.isArray(f))) throw new Error(tr("Frame invalide dans le fichier projet"));
  const manifest = { ...raw, frames: raw.frames.map(f => ({ ...f })) };
  if (version === 1) {
    manifest.frames = manifest.frames.map(f => ({
      ...f,
      ref: createLocalId(),
      sourceFilename: '',
    }));
    manifest.version = 2;
  }
  manifest.version = FORMAT_VERSION;
  return manifest;
}

function validateProjectManifest(manifest) {
  if (!['16/9', '9/16'].includes(manifest.frameRatio || DEFAULT_RATIO)) {
    throw new Error(tr("Ratio de projet invalide"));
  }
  if (typeof manifest.name !== 'undefined' && typeof manifest.name !== 'string') throw new Error(tr("Nom de projet invalide"));
  if (typeof manifest.figmaLink !== 'undefined' && typeof manifest.figmaLink !== 'string') throw new Error(tr("Lien Figma invalide"));
  for (const key of ['client','revision']) if (manifest[key] != null && typeof manifest[key] !== 'string') throw new Error(tr("Information projet invalide : ") + key);
  if (manifest.status != null && !['draft','review','approved'].includes(manifest.status)) throw new Error(tr("Statut invalide"));
  if (manifest.frames.length > 2000) throw new Error(tr("Un projet peut contenir au maximum 2 000 frames"));
  if (manifest.pdfSettings != null && (typeof manifest.pdfSettings !== 'object' || Array.isArray(manifest.pdfSettings))) throw new Error(tr("Réglages PDF invalides"));
  for (const key of ['front','back','metadata']) if (manifest.pdfSettings?.[key] != null && typeof manifest.pdfSettings[key] !== 'boolean') throw new Error(tr("Option PDF invalide : ") + key);
  if (manifest.pdfSettings?.quality != null && !['sharp','balanced','compact'].includes(manifest.pdfSettings.quality)) throw new Error(tr("Qualité PDF invalide"));
  if (manifest.pdfSettings?.density != null && !PDF_DENSITIES.includes(manifest.pdfSettings.density)) throw new Error(tr("Option PDF invalide : ") + 'density');
  if(manifest.folderPath!=null&&(!Array.isArray(manifest.folderPath)||!manifest.folderPath.length||manifest.folderPath.length>30||manifest.folderPath.some(name=>typeof name!=='string'||!name.trim()||name.trim().length>80)))throw new Error(tr('Nom de dossier invalide'));
  if(manifest.folderName!=null&&(typeof manifest.folderName!=='string'||!manifest.folderName.trim()||manifest.folderName.trim().length>80))throw new Error(tr('Nom de dossier invalide'));
  if(manifest.thumbnailPosition!=null&&(typeof manifest.thumbnailPosition!=='object'||Array.isArray(manifest.thumbnailPosition)||['x','y'].some(key=>typeof manifest.thumbnailPosition[key]!=='number'||!Number.isFinite(manifest.thumbnailPosition[key])||manifest.thumbnailPosition[key]<0||manifest.thumbnailPosition[key]>100)))throw new Error(tr('Cadrage de couverture invalide'));
  assertDataUrl(manifest.thumbnailImage,tr('Couverture de la page d’accueil'));
  assertDataUrl(manifest.coverImage, tr("Couverture"));
  assertDataUrl(manifest.backCoverImage, tr("4ème de couverture"));
  manifest.frames.forEach((f, i) => {
    if (!f || typeof f !== 'object') throw new Error(tr("Frame {0} invalide",i + 1));
    if (typeof f.description !== 'undefined' && typeof f.description !== 'string') throw new Error(tr("Description frame {0} invalide",i + 1));
    if (typeof f.voiceover !== 'undefined' && typeof f.voiceover !== 'string') throw new Error(tr("Voix off frame {0} invalide",i + 1));
    if (typeof f.sourceFilename !== 'undefined' && typeof f.sourceFilename !== 'string') throw new Error(tr("Nom de source frame {0} invalide",i + 1));
    if (f.duration != null && (typeof f.duration !== 'number' || !Number.isFinite(f.duration) || f.duration < 0)) throw new Error(tr("Durée frame {0} invalide",i + 1));
    if (f.shot != null && (typeof f.shot !== 'string' || f.shot.length > 200)) throw new Error(tr("Plan frame {0} invalide",i + 1));
    for (const key of ['description','voiceover']) if ((f[key] || '').length > 50000) throw new Error(tr("Texte trop long : frame {0} (50 000 caractères maximum)",i + 1));
    assertDataUrl(f.image, `Image frame ${i + 1}`);
    validateSketch(f.sketch);
    if(f.sketch && !f.image)throw new Error(tr("Image du croquis manquante"));
  });
}

async function importProjectFile(file) {
  if (file.size > 250 * 1024 * 1024) throw new Error(tr("Ce fichier dépasse la limite de 250 Mo"));
  const text = await file.text();
  const raw = JSON.parse(text);
  const manifest = migrateProjectManifest(raw);
  validateProjectManifest(manifest);

  // Tout décoder avant d'écrire quoi que ce soit en base : import atomique côté utilisateur.
  const prepared = {
    thumbnail:manifest.thumbnailImage?base64ToBlob(manifest.thumbnailImage):null,
    cover: manifest.coverImage ? base64ToBlob(manifest.coverImage) : null,
    backCover: manifest.backCoverImage ? base64ToBlob(manifest.backCoverImage) : null,
    frames: manifest.frames.map((entry) => {
      const imageData = entry.image ? base64ToBlob(entry.image) : null;
      return {
        stableRef: (typeof entry.ref === 'string' && entry.ref) ? entry.ref : createLocalId(),
        sourceFilename: entry.sourceFilename || '',
        description: entry.description ?? '',
        voiceover: entry.voiceover ?? '',
        duration: parseDuration(entry.duration),
        shot: cleanShot(entry.shot),
        sketch: cloneSketch(entry.sketch),
        imageData,
      };
    }),
  };

  const images = [prepared.thumbnail,prepared.cover, prepared.backCover, ...prepared.frames.map(f => f.imageData)].filter(Boolean);
  for (const item of images) {
    const checked = await fileToImageBlob(new File([item.blob], item.mimeType === 'image/svg+xml' ? 'image.svg' : 'image', {type:item.mimeType}));
    Object.assign(item,checked);
  }

  const importPath=manifest.folderPath||(manifest.folderName?[manifest.folderName]:null);
  const importFolder=importPath&&!homeFolders.some(folder=>folder.id===homeFolderId)?await ensureHomeFolderPath(importPath):null;
  const project = await createProject(manifest.name || tr("Projet importé"), manifest.frameRatio || DEFAULT_RATIO);
  if(importFolder)project.folderId=importFolder.id;
  project.thumbnailBlob=prepared.thumbnail?.blob||null;project.thumbnailMimeType=prepared.thumbnail?.mimeType||null;project.thumbnailPosition=normalizeHomePosition(manifest.thumbnailPosition);
  project.figmaLink = manifest.figmaLink || '';
  project.pdfSettings = normalizePdfSettings(manifest.pdfSettings);
  project.client = manifest.client || ''; project.revision = manifest.revision || 'V1'; project.status = manifest.status || 'draft';
  if (prepared.cover) {
    project.coverBlob = prepared.cover.blob;
    project.coverMimeType = prepared.cover.mimeType;
  }
  if (prepared.backCover) {
    project.backCoverBlob = prepared.backCover.blob;
    project.backCoverMimeType = prepared.backCover.mimeType;
  }

  const importedFrames = prepared.frames.map((entry) => ({
    id: createLocalId(),
    stableRef: entry.stableRef,
    sourceFilename: entry.sourceFilename,
    description: entry.description,
    voiceover: entry.voiceover,
    duration: entry.duration,
    shot: entry.shot,
    sketch: cloneSketch(entry.sketch),
    imageBlob: entry.imageData?.blob ?? null,
    imageMimeType: entry.imageData?.mimeType ?? null,
    imageDirty: !!entry.imageData,
  }));

  try {
    await saveProject(project, importedFrames);
    for (const f of importedFrames) f.imageDirty = false;
  } catch (err) {
    try { await deleteProject(project.id); } catch (_) {}
    throw err;
  }
  return { project, frames: importedFrames, manifest };
}

// ══════════════════════════════════════════════════════════
// PDF EXPORT
// ══════════════════════════════════════════════════════════
function getPdfLib() {
  if (!window.PDFLib) {
    throw new Error(tr("Le moteur PDF est indisponible. Téléchargez à nouveau le fichier complet du studio."));
  }
  return window.PDFLib;
}

async function loadFonts(pdfDoc, StandardFonts) {
  // Inter is bundled as three static weights; no network is required. The fonts
  // are embedded whole: pdf-lib's subsetter drops most of Inter's glyphs.
  try {
    if (!window.fontkit) throw new Error('fontkit non chargé');
    pdfDoc.registerFontkit(window.fontkit);
    const bytes = encoded => Uint8Array.from(atob(encoded), c => c.charCodeAt(0)).buffer;
    const [light, regular, medium] = await Promise.all([
      pdfDoc.embedFont(bytes('@@b64:fonts/pdf/Inter-PDF-Light.ttf@@'), { subset: false }),
      pdfDoc.embedFont(bytes('@@b64:fonts/pdf/Inter-PDF-Regular.ttf@@'), { subset: false }),
      pdfDoc.embedFont(bytes('@@b64:fonts/pdf/Inter-PDF-Medium.ttf@@'), { subset: false }),
    ]);
    return { light, regular, medium };
  } catch (err) {
    console.warn('Inter PDF indisponible, fallback Helvetica :', err?.message || err);
    const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
    return { light: regular, regular, medium: await pdfDoc.embedFont(StandardFonts.HelveticaBold) };
  }
}



function containRect(sourceW, sourceH, boxW, boxH) {
  const scale = Math.min(boxW / sourceW, boxH / sourceH);
  const width = sourceW * scale;
  const height = sourceH * scale;
  return { width, height, x: (boxW - width) / 2, y: (boxH - height) / 2 };
}

function normalizePdfSettings(value={}) {return {quality:['compact','balanced','sharp'].includes(value?.quality)?value.quality:'balanced',density:PDF_DENSITIES.includes(value?.density)?value.density:'large',front:value?.front!==false,back:value?.back!==false,metadata:value?.metadata===true};}
// Frames per page: large images, a board, or a contact sheet. The grid depends on the frame format.
const PDF_DENSITIES = ['large','medium','small'];
function pdfGrid(project) {
  const vertical = (project?.frameRatio || DEFAULT_RATIO) === '9/16';
  const tier = PDF_DENSITIES.indexOf(normalizePdfSettings(project?.pdfSettings).density);
  const [cols, rows] = (vertical ? [[3,1],[5,1],[5,2]] : [[2,1],[3,2],[4,3]])[tier];
  return { cols, rows, perPage:cols * rows, tier, vertical };
}

// Preserve deliberate newlines and wrap identifiers/URLs that have no spaces.
function wrapPdfText(text, font, size, width, firstWidth = width) {
  const lines = [];
  const measure = value => font.widthOfTextAtSize(value, size);
  const available = () => Math.max(8, lines.length === 0 ? firstWidth : width);
  for (const paragraph of String(text || '').replace(/\r\n?/g, '\n').split('\n')) {
    if (!paragraph.trim()) { lines.push(''); continue; }
    let line = '';
    for (let word of paragraph.trim().split(/[^\S\n]+/)) {
      const candidate = line ? line + ' ' + word : word;
      if (measure(candidate) <= available()) { line = candidate; continue; }
      if (line) { lines.push(line); line = ''; }
      const chars = Array.from(word);
      while (chars.length && measure(chars.join('')) > available()) {
        let n = 1;
        while (n < chars.length && measure(chars.slice(0, n + 1).join('')) <= available()) n++;
        lines.push(chars.splice(0, n).join(''));
      }
      line = chars.join('');
    }
    if (line) lines.push(line);
  }
  return lines.length ? lines : [''];
}

async function rasterizeForPdf(blob, mimeType, quality = 'sharp') {
  const url = URL.createObjectURL(blob);
  try {
    const img = await loadImage(url);
    const limit = quality === 'compact' ? 1280 : quality === 'balanced' ? 1800 : 2400;
    const scale = Math.min(1, limit / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    // Canvas normalizes EXIF orientation. Lossless PNG preserves line art and small type.
    const outputMime = quality === 'sharp' && !/image\/jpe?g/i.test(mimeType || blob.type) ? 'image/png' : 'image/jpeg';
    const rendered = await new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error(tr("Image impossible à convertir"))), outputMime, quality === 'compact' ? .82 : quality === 'balanced' ? .90 : .94));
    return { bytes: new Uint8Array(await rendered.arrayBuffer()), mimeType: outputMime };
  } finally { URL.revokeObjectURL(url); }
}

async function embedFullPageImage(pdfDoc, page, blob, quality = 'sharp') {
  const normalized = await rasterizeForPdf(blob, blob.type, quality);
  const img = normalized.mimeType === 'image/png' ? await pdfDoc.embedPng(normalized.bytes) : await pdfDoc.embedJpg(normalized.bytes);
  const fit = containRect(img.width, img.height, PAGE_W, PAGE_H);
  page.drawImage(img, { x: fit.x, y: fit.y, width: fit.width, height: fit.height });
}

async function exportStoryboardPdf(project, frameList, options = {}) {
  if (!frameList.length) throw new Error(tr("Ajoutez au moins une frame avant d’exporter."));
  const checkCancelled=()=>{if(options.isCancelled?.())throw Object.assign(new Error('Export annulé'),{name:'AbortError'});};
  checkCancelled();
  const settings = normalizePdfSettings(project.pdfSettings);
  const { PDFDocument, rgb, StandardFonts, setCharacterSpacing } = getPdfLib();
  const pdfDoc = await PDFDocument.create();
  const { light, regular, medium } = await loadFonts(pdfDoc, StandardFonts);
  pdfDoc.setTitle(project.name || 'Storyboard');
  pdfDoc.setSubject([project.client, project.revision].filter(Boolean).join(' · '));
  pdfDoc.setCreator('Storyboard Studio 1.5');
  const hex = value => rgb(parseInt(value.slice(1,3),16)/255, parseInt(value.slice(3,5),16)/255, parseInt(value.slice(5,7),16)/255);
  const INK = hex('#2F2F2F'), GREY = hex('#8A857E'), RULE = hex('#D5D1CA'), RULE_STRONG = hex('#B9B4AC'), WELL = hex('#EFEDE8'), PAPER = hex('#E4E1DB'), ACCENT = hex('#FF4F17');
  const characterSet = new Set(regular.getCharacterSet());
  const unsupported = new Map();
  const safeText = (text, context = 'Document') => Array.from(String(text || '').normalize('NFC').replace(/\r\n?/g, '\n').replace(/\t/g, '    ').replace(/ /g, ' ')).map(ch => {
    if (ch === '\n' || characterSet.has(ch.codePointAt(0))) return ch;
    if (ch.codePointAt(0) < 32) return '';
    if (!unsupported.has(context)) unsupported.set(context, new Set());
    unsupported.get(context).add(ch);
    return '?';
  }).join('');
  // Text with optional tracking (in em), which pdf-lib's drawText does not offer.
  const widthOf = (text, font, size, tracking = 0) => font.widthOfTextAtSize(text, size) + tracking * size * Array.from(text).length;
  const draw = (page, text, x, y, { font = regular, size = PDF_TEXT_SIZE, color = INK, tracking = 0, align = 'left' } = {}) => {
    if (!text) return;
    if (align === 'right') x -= widthOf(text, font, size, tracking);
    if (tracking) page.pushOperators(setCharacterSpacing(tracking * size));
    page.drawText(text, { x, y, size, font, color });
    if (tracking) page.pushOperators(setCharacterSpacing(0));
  };
  const rule = (page, x, y, width, color = RULE, thickness = .5) => page.drawLine({ start:{ x, y }, end:{ x:x + width, y }, thickness, color });
  const ellipsize = (value, font, size, width, context = tr("Informations du projet")) => {
    let text = safeText(value, context).replace(/\n/g, ' ');
    if (font.widthOfTextAtSize(text, size) <= width) return text;
    while (text && font.widthOfTextAtSize(text + '…', size) > width) text = Array.from(text).slice(0,-1).join('');
    return text + '…';
  };
  const two = value => String(value).padStart(2, '0');

  const projectName = project.name || 'Storyboard';
  const { cols, rows, perPage, tier, vertical:isVertical } = pdfGrid(project);
  // Type and spacing step down with the density of the page.
  const T = [
    { number:22, text:PDF_TEXT_SIZE, line:PDF_LINE, label:PDF_LABEL_SIZE, labelW:PDF_LABEL_W, pad:PDF_ROW_PAD, gutter:PDF_GUTTER, rowGap:0, imageGap:10, textGap:14 },
    { number:15, text:8, line:10.5, label:6.8, labelW:38, pad:6, gutter:18, rowGap:20, imageGap:7, textGap:10 },
    { number:12, text:7, line:9, label:6, labelW:30, pad:4.5, gutter:14, rowGap:16, imageGap:6, textGap:7 },
  ][tier];
  const storyboardPages = Math.ceil(frameList.length / perPage);
  const colW = (PAGE_W - PDF_MARGIN * 2 - T.gutter * (cols - 1)) / cols;
  const anyVo = frameList.some(f => (f.voiceover || '').trim());
  const top = PAGE_H - PDF_MARGIN, bottom = PDF_MARGIN + PDF_FOOTER;
  const cellH = (top - bottom - T.rowGap * (rows - 1)) / rows;
  const NUMBER_H = T.number * .73, IMAGE_GAP = T.imageGap, TEXT_GAP = T.textGap;
  // Each frame keeps room for its notes: more on a single row, a few lines on a grid.
  const reservedLines = rows > 1 ? 3 : isVertical ? (anyVo ? 10 : 7) : 0;
  const reservedText = reservedLines ? (rows > 1 ? 1 : anyVo ? 2 : 1) * T.pad * 2 + reservedLines * T.line : 0;
  const imageH = Math.min(colW * (isVertical ? 16/9 : 9/16), cellH - NUMBER_H - IMAGE_GAP - TEXT_GAP - reservedText);
  const imageW = Math.min(colW, imageH * (isVertical ? 9/16 : 16/9));
  const textH = cellH - NUMBER_H - IMAGE_GAP - imageH - TEXT_GAP;
  const textW = colW - T.labelW;
  const runtime = totalRuntime(frameList);
  const imageErrors = [], missingImages = [], continuedNotes = [];
  const contentPages = [];
  const embedded = new Map();
  const embedFrame = async frame => {
    checkCancelled();
    if (embedded.has(frame.imageBlob)) return embedded.get(frame.imageBlob);
    const data = await rasterizeForPdf(frame.imageBlob, frame.imageMimeType, settings.quality);
    const img = data.mimeType === 'image/png' ? await pdfDoc.embedPng(data.bytes) : await pdfDoc.embedJpg(data.bytes);
    embedded.set(frame.imageBlob, img);
    return img;
  };

  // ── Covers: typographic, drawn as vectors ──
  const formatLabel = isVertical ? '9:16 · Vertical' : '16:9 · Horizontal';
  const dateLabel = new Date().toLocaleDateString(uiLanguage === 'en' ? 'en-GB' : 'fr-FR', { day:'numeric', month:'long', year:'numeric' });
  const COVER_MARGIN = 44;
  const coverBase = page => {
    page.drawRectangle({ x:0, y:0, width:PAGE_W, height:PAGE_H, color:PAPER });
    page.drawCircle({ x:COVER_MARGIN + 3.5, y:PAGE_H - COVER_MARGIN - 3.2, size:3.5, color:ACCENT });
    draw(page, 'Storyboard', COVER_MARGIN + 14, PAGE_H - COVER_MARGIN - 6.8, { font:medium, size:10 });
  };
  const fitTitle = (value, width, sizes, maxLines) => {
    const text = safeText(value, tr("Informations du projet")).replace(/\s*\n\s*/g, ' ').trim();
    for (const size of sizes) {
      const lines = wrapPdfText(text, medium, size, width);
      if (lines.length <= maxLines) return { size, lines };
    }
    const size = sizes.at(-1), lines = wrapPdfText(text, medium, size, width).slice(0, maxLines);
    lines[maxLines - 1] = ellipsize(lines[maxLines - 1] + '…', medium, size, width);
    return { size, lines };
  };
  const drawFrontCover = page => {
    coverBase(page);
    draw(page, safeText(dateLabel), PAGE_W - COVER_MARGIN, PAGE_H - COVER_MARGIN - 6.8, { size:10, color:GREY, align:'right' });
    const title = fitTitle(projectName, PAGE_W - COVER_MARGIN * 2 - 120, [64, 56, 48, 42, 36, 30, 26], 3);
    const leading = title.size * 1.04;
    title.lines.forEach((line, i) => draw(page, line, COVER_MARGIN - title.size * .04, 150 + (title.lines.length - 1 - i) * leading, { font:medium, size:title.size, tracking:-.028 }));
    rule(page, COVER_MARGIN, 112, PAGE_W - COVER_MARGIN * 2, RULE_STRONG, .75);
    const facts = [[tr("Client"), project.client], [tr("Version"), project.revision], ['Format', formatLabel], ['Frames', two(frameList.length)], [tr("Durée"), runtime ? formatRuntime(runtime) : '']].filter(([, value]) => String(value || '').trim());
    const factW = (PAGE_W - COVER_MARGIN * 2) / 5;
    facts.forEach(([label, value], i) => {
      draw(page, safeText(label), COVER_MARGIN + i * factW, 92, { size:8, color:GREY });
      draw(page, ellipsize(value, medium, 10.5, factW - 16), COVER_MARGIN + i * factW, 76, { font:medium, size:10.5 });
    });
  };
  const drawBackCover = page => {
    coverBase(page);
    draw(page, safeText(tr("Fin")), COVER_MARGIN, 150, { size:10, color:GREY });
    const title = fitTitle(projectName, PAGE_W - COVER_MARGIN * 2 - 120, [28, 24, 20], 1);
    draw(page, title.lines[0], COVER_MARGIN - title.size * .03, 122, { font:medium, size:title.size, tracking:-.02 });
    rule(page, COVER_MARGIN, 100, PAGE_W - COVER_MARGIN * 2, RULE_STRONG, .75);
    draw(page, ellipsize([project.client, project.revision, dateLabel].map(v => String(v || '').trim()).filter(Boolean).join('  ·  '), regular, 9, PAGE_W - COVER_MARGIN * 2), COVER_MARGIN, 80, { size:9, color:GREY });
  };

  if (settings.front) {
    const page = pdfDoc.addPage([PAGE_W, PAGE_H]);
    if (project.coverBlob) await embedFullPageImage(pdfDoc, page, project.coverBlob, settings.quality);
    else drawFrontCover(page);
  }

  // ── Frames ──
  for (let pageIdx = 0; pageIdx < storyboardPages; pageIdx++) {
    checkCancelled();
    options.onProgress?.(tr("Composition {0} / {1}",pageIdx + 1,storyboardPages));
    const page = pdfDoc.addPage([PAGE_W, PAGE_H]);
    contentPages.push(page);
    for (let cell = 0; cell < perPage; cell++) {
      checkCancelled();
      const index = pageIdx * perPage + cell;
      if (index >= frameList.length) break;
      const frame = frameList[index];
      const colX = PDF_MARGIN + (cell % cols) * (colW + T.gutter);
      const cellTop = top - Math.floor(cell / cols) * (cellH + T.rowGap);
      draw(page, two(index + 1), colX - T.number * .035, cellTop - NUMBER_H, { font:light, size:T.number, tracking:-.02 });
      const timing = [cleanShot(frame.shot), frame.duration ? formatSeconds(frame.duration) + ' s' : ''].filter(Boolean).join('  ·  ');
      if (timing) draw(page, ellipsize(timing, regular, T.label + 1, colW - T.number * 1.8, `Frame ${index + 1} · ${tr("Plan")}`), colX + colW, cellTop - NUMBER_H, { size:T.label + 1, color:GREY, align:'right' });
      const boxY = cellTop - NUMBER_H - IMAGE_GAP - imageH;
      let img = null;
      if (frame.imageBlob) {
        try { img = await embedFrame(frame); }
        catch (error) { imageErrors.push(index + 1); console.warn('Frame illisible', index + 1, error.message); }
      } else missingImages.push(index + 1);
      // Every frame keeps the same footprint; an image of another shape sits centred in its well.
      page.drawRectangle({ x:colX, y:boxY, width:imageW, height:imageH, color:WELL });
      if (img) {
        const fit = containRect(img.width, img.height, imageW, imageH);
        page.drawImage(img, { x:colX + fit.x, y:boxY + fit.y, width:fit.width, height:fit.height });
      } else {
        const label = safeText(tr("Sans image"));
        draw(page, label, colX + (imageW - widthOf(label, regular, T.label + .5)) / 2, boxY + imageH / 2 - 3, { size:T.label + .5, color:GREY });
      }
      page.drawRectangle({ x:colX, y:boxY, width:imageW, height:imageH, borderColor:RULE, borderWidth:.5 });

      // Notes: a label column and a text column, one ruled row per section.
      const sections = [[tr("Action"), frame.description], [tr("Voix off"), frame.voiceover]]
        .map(([label, text]) => ({ label, body:safeText(String(text || '').trim(), `Frame ${index + 1} · ${label}`) }))
        .filter(section => section.body)
        .map(section => ({ ...section, lines:wrapPdfText(section.body, regular, T.text, textW) }));
      if (!sections.length) continue;
      const capacity = Math.max(sections.length, Math.floor((textH - sections.length * T.pad * 2) / T.line));
      const share = Math.floor(capacity / sections.length);
      let spare = capacity - sections.reduce((sum, section) => sum + Math.min(section.lines.length, share), 0);
      for (const section of sections) {
        const extra = Math.max(0, Math.min(spare, section.lines.length - share));
        section.room = Math.min(section.lines.length, share) + extra;
        spare -= extra;
      }
      let y = boxY - TEXT_GAP;
      for (const section of sections) {
        const overflow = section.lines.length > section.room;
        const shown = section.lines.slice(0, overflow ? Math.max(1, section.room - 1) : section.room);
        if (overflow) continuedNotes.push({ frame:index + 1, section:section.label, text:section.body });
        rule(page, colX, y, colW);
        const baseline = y - T.pad - T.text + 1.5;
        draw(page, safeText(section.label), colX, baseline, { size:T.label, color:GREY });
        shown.forEach((line, i) => draw(page, line, colX + T.labelW, baseline - i * T.line, { size:T.text }));
        if (overflow) draw(page, safeText(tr(tier ? "Suite en fin de document." : "Suite : notes en fin de document.")), colX + T.labelW, baseline - shown.length * T.line, { size:T.label, color:GREY });
        y -= (shown.length + (overflow ? 1 : 0)) * T.line + T.pad * 2;
      }
    }
  }

  // ── Notes that did not fit: every word is kept, on their own pages ──
  const NOTE_LABEL_W = 120, NOTE_SIZE = 9.5, NOTE_LINE = 14;
  let notePage = null, noteY = 0;
  const nextNotesPage = () => {
    notePage = pdfDoc.addPage([PAGE_W, PAGE_H]); contentPages.push(notePage);
    draw(notePage, safeText(tr("Notes complémentaires")), PDF_MARGIN - .5, top - 13, { font:medium, size:16, tracking:-.02 });
    noteY = top - 34;
  };
  for (const note of continuedNotes) {
    checkCancelled();
    const lines = wrapPdfText(note.text, regular, NOTE_SIZE, PAGE_W - PDF_MARGIN * 2 - NOTE_LABEL_W);
    let offset = 0;
    while (offset < lines.length) {
      if (!notePage || noteY < bottom + NOTE_LINE * 3) nextNotesPage();
      rule(notePage, PDF_MARGIN, noteY, PAGE_W - PDF_MARGIN * 2);
      const baseline = noteY - PDF_ROW_PAD - NOTE_SIZE + 1.5;
      draw(notePage, `Frame ${two(note.frame)}`, PDF_MARGIN, baseline, { font:medium, size:NOTE_SIZE });
      draw(notePage, safeText(note.section + (offset ? tr(" (suite)") : '')), PDF_MARGIN, baseline - NOTE_LINE, { size:PDF_LABEL_SIZE, color:GREY });
      let row = 0;
      while (offset < lines.length && baseline - row * NOTE_LINE >= bottom) {
        if (lines[offset]) draw(notePage, lines[offset], PDF_MARGIN + NOTE_LABEL_W, baseline - row * NOTE_LINE, { size:NOTE_SIZE });
        row++; offset++;
      }
      noteY = baseline - Math.max(row, 2) * NOTE_LINE - PDF_ROW_PAD + NOTE_SIZE;
      if (offset < lines.length) notePage = null;
    }
  }

  // ── Page furniture ──
  contentPages.forEach((page, i) => {
    draw(page, `${two(i + 1)} / ${two(contentPages.length)}`, PAGE_W - PDF_MARGIN, PDF_MARGIN - 8, { size:8, color:GREY, align:'right' });
    if (settings.metadata) {
      const name = ellipsize(projectName, medium, 8, 300);
      draw(page, name, PDF_MARGIN, PDF_MARGIN - 8, { font:medium, size:8 });
      draw(page, ellipsize([project.client, project.revision].map(v => String(v || '').trim()).filter(Boolean).join('  ·  '), regular, 8, 280), PDF_MARGIN + medium.widthOfTextAtSize(name, 8) + 12, PDF_MARGIN - 8, { size:8, color:GREY });
    }
  });

  if (settings.back) {
    const page = pdfDoc.addPage([PAGE_W, PAGE_H]);
    if (project.backCoverBlob) await embedFullPageImage(pdfDoc, page, project.backCoverBlob, settings.quality);
    else drawBackCover(page);
  }
  const warnings = {textOverflows:[], missingImages, imageErrors, unsupportedCharacters:[...unsupported].map(([context, chars])=>({context,characters:[...chars].join(' ')}))};
  const hasWarnings = missingImages.length || imageErrors.length || unsupported.size;
  if (hasWarnings && !options.allowWarnings) return {ok:false,requiresConfirmation:true,warnings,continuedNotes};
  const blob = new Blob([await pdfDoc.save()], {type:'application/pdf'});
  const safeName = [projectName,project.revision].filter(Boolean).join(' - ').replace(/[^\w\sÀ-ÿ-]/g,'').trim() || 'storyboard';
  const result = {ok:true,warnings,continuedNotes,blob,filename:safeName+'.pdf',pages:pdfDoc.getPageCount()};
  if (!options.returnBlob) downloadBlob(blob,result.filename);
  return result;
}


function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ══════════════════════════════════════════════════════════
// MAIN
// ══════════════════════════════════════════════════════════

// ── DOM refs ───────────────────────────────────────────────
const viewHome = document.getElementById('view-home');
const viewEditor = document.getElementById('view-editor');
const projectList = document.getElementById('project-list');
const emptyProjects = document.getElementById('empty-projects');
const frameList = document.getElementById('frame-list');
const emptyFrames = document.getElementById('empty-frames');
const projectNameInput = document.getElementById('project-name');
const saveIndicator = document.getElementById('save-indicator');
const editorMain = document.getElementById('editor-main');
const fileInput = document.getElementById('file-input');
const projectFileInput = document.getElementById('project-file-input');
const coverFileInput = document.getElementById('cover-file-input');
const backCoverFileInput = document.getElementById('back-cover-file-input');
const coverPreview = document.getElementById('cover-preview');
const backCoverPreview = document.getElementById('back-cover-preview');
const btnDeleteCover = document.getElementById('btn-delete-cover');
const btnDeleteBackCover = document.getElementById('btn-delete-back-cover');
const frameCountEl = document.getElementById('frame-count');
const btnUndo = document.getElementById('btn-undo');
const btnRedo = document.getElementById('btn-redo');
const preflightModal = document.getElementById('preflight-modal');
const preflightList = document.getElementById('preflight-list');
const imagePreviewModal = document.getElementById('image-preview-modal');
const imagePreviewImg = document.getElementById('image-preview-img');
const imagePreviewTitle = document.getElementById('image-preview-title');

let pendingFrameTarget = null;

// ── Professional editor state ──────────────────────────────
function cloneFrameState(frame) {
  return {
    id: frame.id,
    stableRef: frame.stableRef || frame.id,
    sourceFilename: frame.sourceFilename || '',
    description: frame.description || '',
    voiceover: frame.voiceover || '',
    duration: parseDuration(frame.duration),
    shot: frame.shot || '',
    sketch: cloneSketch(frame.sketch),
    imageBlob: frame.imageBlob || null,
    imageMimeType: frame.imageMimeType || null,
    activeTab: frame.activeTab || 'action',
  };
}

function captureEditorSnapshot() {
  if (!currentProject) return null;
  return {
    project: {
      name: currentProject.name || DEFAULT_PROJECT_NAME,
      client: currentProject.client || '', revision: currentProject.revision || 'V1', status: currentProject.status || 'draft',
      frameRatio: currentProject.frameRatio || DEFAULT_RATIO,
      pdfSettings: normalizePdfSettings(currentProject.pdfSettings),
      figmaLink: currentProject.figmaLink || '',
      coverBlob: currentProject.coverBlob || null,
      coverMimeType: currentProject.coverMimeType || null,
      backCoverBlob: currentProject.backCoverBlob || null,
      backCoverMimeType: currentProject.backCoverMimeType || null,
    },
    frames: frames.map(cloneFrameState),
    selectedFrameId,
    selectedFrameIds: [...selectedFrameIds],
  };
}

function resetHistory() {
  undoStack = [];
  redoStack = [];
  selectedFrameIds.clear(); selectionAnchor = null;
  textEditSnapshots.clear();
  updateHistoryButtons();
}

function updateHistoryButtons() {
  if (btnUndo) btnUndo.disabled = undoStack.length === 0;
  if (btnRedo) btnRedo.disabled = redoStack.length === 0;
}

function pushHistory(label, snapshot = captureEditorSnapshot()) {
  if (!snapshot) return;
  undoStack.push({ label, snapshot });
  if (undoStack.length > HISTORY_LIMIT) undoStack.shift();
  redoStack = [];
  updateHistoryButtons();
}

// After undo/redo: a frame whose image is unchanged keeps its URL, so its
// card is not rebuilt and nothing is decoded again.
function rebuildFrameObjectUrls(previousFrames = []) {
  const previous = new Map(previousFrames.map(f => [f.id, f]));
  const kept = new Map();
  for (const frame of frames) {
    const before = previous.get(frame.id);
    frame.objectUrl = !frame.imageBlob ? null : before?.objectUrl && before.imageBlob === frame.imageBlob ? before.objectUrl : blobToObjectUrl(frame.imageBlob);
    if (frame.objectUrl) kept.set(frame.id, frame.objectUrl);
  }
  const live = new Set(kept.values());
  for (const url of objectUrls.values()) if (!live.has(url)) URL.revokeObjectURL(url);
  objectUrls.clear();
  for (const [id, url] of kept) objectUrls.set(id, url);
}

function restoreEditorSnapshot(snapshot) {
  if (!snapshot || !currentProject) return;
  if (currentProject.coverObjectUrl) URL.revokeObjectURL(currentProject.coverObjectUrl);
  if (currentProject.backCoverObjectUrl) URL.revokeObjectURL(currentProject.backCoverObjectUrl);

  Object.assign(currentProject, snapshot.project);
  currentProject.coverObjectUrl = currentProject.coverBlob ? blobToObjectUrl(currentProject.coverBlob) : null;
  currentProject.backCoverObjectUrl = currentProject.backCoverBlob ? blobToObjectUrl(currentProject.backCoverBlob) : null;
  selectedFrameIds = new Set(snapshot.selectedFrameIds || []);
  const previousFrames = frames;
  frames = snapshot.frames.map((f) => ({ ...f, objectUrl: null }));
  selectedFrameId = frames.some(f => f.id === snapshot.selectedFrameId) ? snapshot.selectedFrameId : null;
  rebuildFrameObjectUrls(previousFrames);
  refreshImageDirtiness();

  projectNameInput.value = currentProject.name;
  applyFrameRatio(currentProject.frameRatio);
  updateCoverPreview(coverPreview, currentProject.coverObjectUrl, btnDeleteCover);
  updateCoverPreview(backCoverPreview, currentProject.backCoverObjectUrl, btnDeleteBackCover);
  renderFrames();
  initSortable();
  initFigmaLink();
  scheduleSave();
}

function undo() {
  document.activeElement?.blur();
  if (!undoStack.length || !currentProject) return;
  const entry = undoStack.pop();
  redoStack.push({ label: entry.label, snapshot: captureEditorSnapshot() });
  restoreEditorSnapshot(entry.snapshot);
  updateHistoryButtons();
  showToast(tr("Annulé : {0}",entry.label));
}

function redo() {
  document.activeElement?.blur();
  if (!redoStack.length || !currentProject) return;
  const entry = redoStack.pop();
  undoStack.push({ label: entry.label, snapshot: captureEditorSnapshot() });
  restoreEditorSnapshot(entry.snapshot);
  updateHistoryButtons();
  showToast(tr("Rétabli : {0}",entry.label));
}

function resetSaveState() {
  clearTimeout(saveTimeout);
  saveTimeout = null;
  dirtyRevision = 0;
  savedRevision = 0;
  saveInFlight = null;
  saveFailed = null;
  hasPendingSave = false;
  showSaveProblem();
  if (saveIndicator) {
    saveIndicator.textContent = tr("Enregistré ici");
    saveIndicator.classList.remove('saving', 'error');
    saveIndicator.title = tr("Enregistré dans ce navigateur. Exportez une copie pour une sauvegarde indépendante.");
  }
}

function isSavePending() {
  return !!currentProject && (dirtyRevision > savedRevision || !!saveTimeout || !!saveInFlight || !!saveFailed);
}

function selectFrame(id) {
  selectedFrameId = id && frames.some(f => f.id === id) ? id : null;
  frameList.querySelectorAll('.frame-card').forEach(card => card.classList.toggle('selected', card.dataset.frameId === selectedFrameId));
  syncSelection();
}

// Initialization runs after all workspace state is declared.

// ── Navigation ─────────────────────────────────────────────
async function showHome() {
  loadToken++; // annule tout chargement de projet en cours
  resetSaveState();
  resetHistory();
  selectedFrameId = null;
  hideDragHint();
  viewHome.classList.remove('hidden');
  viewEditor.classList.add('hidden');
  if (currentProject?.coverObjectUrl)     URL.revokeObjectURL(currentProject.coverObjectUrl);
  if (currentProject?.backCoverObjectUrl) URL.revokeObjectURL(currentProject.backCoverObjectUrl);
  currentProject = null;
  frames = [];
  revokeAllUrls();
  resetPreviews();
  storedImages = new Map();
  await renderProjectList();
}

async function openProject(id) {
  const token = ++loadToken;
  const project = await getProject(id);
  if (token !== loadToken) return;
  if (!project) { showHome(); return; }

  // Migration coverImage → coverBlob
  if (project.coverImage && !project.coverBlob) {
    project.coverBlob = project.coverImage.blob || null;
    project.coverMimeType = project.coverImage.mimeType || null;
  }
  delete project.coverImage;

  project.frameRatio = project.frameRatio || DEFAULT_RATIO;
  project.figmaLink  = project.figmaLink  || '';

  if (project.coverBlob) {
    project.coverObjectUrl = blobToObjectUrl(project.coverBlob);
  }
  if (project.backCoverBlob) {
    project.backCoverObjectUrl = blobToObjectUrl(project.backCoverBlob);
  }

  const savedFrames = await getFrames(id);
  const storedPreviews = token === loadToken ? await readStoredPreviews(savedFrames.filter(f => f.image?.blob).map(f => f.id)) : null;
  if (token !== loadToken) {
    if (project.coverObjectUrl) URL.revokeObjectURL(project.coverObjectUrl);
    if (project.backCoverObjectUrl) URL.revokeObjectURL(project.backCoverObjectUrl);
    return;
  }

  currentProject = project;
  frames = savedFrames.map((f) => ({
    id: f.id,
    stableRef: f.stableRef || f.id,
    sourceFilename: f.sourceFilename || '',
    description: f.description ?? '',
    voiceover: f.voiceover ?? '',
    duration: parseDuration(f.duration),
    shot: cleanShot(f.shot),
    sketch: cloneSketch(f.sketch),
    imageBlob: f.image?.blob ?? null,
    imageMimeType: f.image?.mimeType ?? null,
    objectUrl: f.image?.blob ? blobToObjectUrl(f.image.blob) : null,
    imageDirty: false,
  }));

  for (const f of frames) {
    if (f.objectUrl) objectUrls.set(f.id, f.objectUrl);
  }
  resetPreviews();
  primeStoredPreviews(frames, storedPreviews);
  rememberStoredImages(frames);

  projectNameInput.value = currentProject.name;
  applyFrameRatio(currentProject.frameRatio);
  updateCoverPreview(coverPreview, currentProject.coverObjectUrl, btnDeleteCover);
  updateCoverPreview(backCoverPreview, currentProject.backCoverObjectUrl, btnDeleteBackCover);

  viewHome.classList.add('hidden');
  viewEditor.classList.remove('hidden');
  resetSaveState();
  resetHistory();
  selectedFrameId = null;
  renderFrames();
  initSortable();
  initFigmaLink();
}

function applyFrameRatio(ratio) {
  document.documentElement.style.setProperty('--frame-ratio', ratio || DEFAULT_RATIO);
}

function updateCoverPreview(el, url, deleteBtn) {
  if (url) {
    el.classList.remove('empty');
    el.innerHTML = `<img src="${url}" alt="" />`;
    deleteBtn.classList.remove('hidden');
  } else {
    el.classList.add('empty');
    el.innerHTML = (uiLanguage==='en'?`<span>Default</span>`:`<span>Par défaut</span>`);
    deleteBtn.classList.add('hidden');
  }
}

// ── Project list ───────────────────────────────────────────
async function renderProjectList() { return buildProjectList(); }

// ── Frames ─────────────────────────────────────────────────
let nameMeasureContext = null;
function fitProjectName() {
  nameMeasureContext ||= document.createElement('canvas').getContext('2d');
  const style = getComputedStyle(projectNameInput);
  nameMeasureContext.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const text = projectNameInput.value || projectNameInput.placeholder || '';
  const spacing = parseFloat(style.letterSpacing) || 0;
  projectNameInput.style.width = Math.ceil(nameMeasureContext.measureText(text).width + spacing * text.length + 22) + 'px';
}

function renderFrames() {
  fitProjectName();
  // Cards that still show the same frame and image are kept and only
  // relabelled: rebuilding them would decode every image again mid-animation.
  animateList(frameList, '.frame-card', 'frameId', () => {
    const existing = new Map();
    frameList.querySelectorAll('.frame-card').forEach(el => { if (el.dataset.frameId) existing.set(el.dataset.frameId, el); });
    updateFrameCount();
    syncBatchSelection();
    emptyFrames.classList.toggle('hidden', frames.length > 0);
    let previous = null;
    frames.forEach((frame, index) => {
      let card = existing.get(frame.id);
      if (card && canReuseFrameCard(card, frame)) { existing.delete(frame.id); refreshFrameCard(card, frame, index); }
      else card = createFrameElement(frame, index);
      const next = previous ? previous.nextElementSibling : frameList.firstElementChild;
      if (next !== card) frameList.insertBefore(card, next);
      previous = card;
    });
    existing.forEach(el => el.remove());
    if (frameList.lastElementChild !== emptyFrames) frameList.appendChild(emptyFrames);
  }, { onPersist:settleFrameCard });
  requestFramePreviews();
}

// A card depends on its frame's id, image and sketch state; everything else is
// refreshed in place, so it also survives undo and redo (which swap the frame objects).
function canReuseFrameCard(card, frame) {
  return card._image === (frame.objectUrl || '') && card._sketch === !!frame.sketch && card._language === uiLanguage;
}

// Everything on a kept card that depends on its place or on shared state
function refreshFrameCard(card, frame, index) {
  labelFrameCard(card, index);
  card.classList.toggle('selected', selectedFrameId === frame.id);
  card.classList.toggle('batch-selected', selectedFrameIds.has(frame.id));
  const check = card.querySelector('.frame-check');
  if (check) check.checked = selectedFrameIds.has(frame.id);
  const taAction = card.querySelector('.desc-action'), taVo = card.querySelector('.desc-vo');
  if (document.activeElement !== taAction && taAction.value !== (frame.description || '')) taAction.value = frame.description || '';
  if (document.activeElement !== taVo && taVo.value !== (frame.voiceover || '')) taVo.value = frame.voiceover || '';
  const shot = card.querySelector('.frame-shot'), seconds = card.querySelector('.frame-seconds');
  if (shot && document.activeElement !== shot && shot.value !== (frame.shot || '')) shot.value = frame.shot || '';
  if (seconds && document.activeElement !== seconds && seconds.value !== formatSeconds(frame.duration)) seconds.value = formatSeconds(frame.duration);
  const source = card.querySelector('.frame-source');
  if (source && source.title !== (frame.sourceFilename || '')) { source.textContent = frame.sourceFilename || tr("Sans visuel source"); source.title = frame.sourceFilename || ''; }
  const activeTab = frame.activeTab || globalNoteMode;
  card.querySelectorAll('.desc-tab').forEach(b => { b.classList.toggle('active', b.dataset.tab === activeTab); b.setAttribute('aria-pressed', b.dataset.tab === activeTab); });
  taAction.classList.toggle('hidden', activeTab !== 'action');
  taVo.classList.toggle('hidden', activeTab !== 'vo');
  updateCardStatus(card, frame);
}

// A card that stayed through a re-render: its number rolls to its new place,
// and an image that just arrived settles in.
function settleFrameCard(card, previous) {
  const was = previous.querySelector('.frame-index')?.textContent, index = card.querySelector('.frame-index');
  if (was && index && was !== index.textContent) rollText(index, index.textContent, was);
  const img = card.querySelector('.frame-image-area img');
  if (img && previous.querySelector('.frame-image-area.empty'))
    img.animate(moving({ opacity:0, transform:'scale(1.02)' }, { opacity:1, transform:'none' }), { duration:320, easing:EASE_ARRIVE });
}

function updateFrameCount() {
  if (!frameCountEl) return;
  const n = frames.length;
  const pages = Math.ceil(n / pdfGrid(currentProject).perPage);
  frameCountEl.textContent = tr("{0} frame{1} · {2} pages PDF avec couvertures · A4 paysage",n,n !== 1 ? 's' : '',n ? pages + 2 : 2);
  syncWorkspace();
}

function createFrameElement(frame, index) {
  const card = document.createElement('div');
  card.className = 'frame-card' + (selectedFrameId === frame.id ? ' selected' : '');
  card.dataset.frameId = frame.id;
  card.tabIndex = 0;
  card.setAttribute("aria-label", `Frame ${index + 1}`);
  const hasImage = !!frame.objectUrl;

  card.innerHTML = (uiLanguage==='en'?`
    <div class="frame-card-header">
      <div class="frame-number">
        <span class="drag-handle" title="Drag to reorder">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="5" cy="4" r="1.2" fill="currentColor"/>
            <circle cx="11" cy="4" r="1.2" fill="currentColor"/>
            <circle cx="5" cy="8" r="1.2" fill="currentColor"/>
            <circle cx="11" cy="8" r="1.2" fill="currentColor"/>
            <circle cx="5" cy="12" r="1.2" fill="currentColor"/>
            <circle cx="11" cy="12" r="1.2" fill="currentColor"/>
          </svg>
        </span>
        <span class="frame-index">${String(index + 1).padStart(2,'0')}</span>
      </div>
      <span class="frame-status"></span>
    </div>
    <div class="frame-image-area ${hasImage ? 'has-image' : 'empty'}" data-frame-id="${frame.id}">
      ${hasImage
        ? (uiLanguage==='en'?`<img ${frameDisplayUrl(frame) ? `src="${frameDisplayUrl(frame)}"` : ''} alt="Frame ${index + 1}" draggable="false" />
           <div class="frame-image-actions">
             <button type="button" class="frame-image-action btn-replace-image" data-frame-id="${frame.id}" title="Replace image" aria-label="Replace image">${uiIcon("replace")}</button>
             <button type="button" class="frame-image-action btn-preview-image" data-frame-id="${frame.id}" title="Enlarge" aria-label="Enlarge">${uiIcon("expand")}</button>
             <button type="button" class="frame-image-action danger btn-remove-image" data-frame-id="${frame.id}" title="Remove image" aria-label="Remove image">${uiIcon("close")}</button>
           </div>`:`<img ${frameDisplayUrl(frame) ? `src="${frameDisplayUrl(frame)}"` : ''} alt="Frame ${index + 1}" draggable="false" />
           <div class="frame-image-actions">
             <button type="button" class="frame-image-action btn-replace-image" data-frame-id="${frame.id}" title="Remplacer l'image" aria-label="Remplacer l'image">${uiIcon("replace")}</button>
             <button type="button" class="frame-image-action btn-preview-image" data-frame-id="${frame.id}" title="Agrandir" aria-label="Agrandir">${uiIcon("expand")}</button>
             <button type="button" class="frame-image-action danger btn-remove-image" data-frame-id="${frame.id}" title="Retirer l'image" aria-label="Retirer l'image">${uiIcon("close")}</button>
           </div>`)
        : (uiLanguage==='en'?`<div class="placeholder">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M16 10v12M10 16h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              <rect x="4" y="4" width="24" height="24" rx="3" stroke="currentColor" stroke-width="1.5"/>
            </svg>
            <p>Click or drop an image</p>
          </div>`:`<div class="placeholder">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M16 10v12M10 16h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              <rect x="4" y="4" width="24" height="24" rx="3" stroke="currentColor" stroke-width="1.5"/>
            </svg>
            <p>Cliquez ou glissez une image</p>
          </div>`)}
    </div>
    <div class="frame-description">
      <div class="frame-desc-tabs">
        <button type="button" class="desc-tab" data-tab="action">Action</button>
        <button type="button" class="desc-tab" data-tab="vo">Voiceover</button>
      </div>
      <textarea aria-label="Action for frame ${index + 1}" class="desc-action" placeholder="Describe the action…" data-frame-id="${frame.id}"></textarea>
      <textarea aria-label="Voiceover for frame ${index + 1}" class="desc-vo hidden" placeholder="Voiceover script…" data-frame-id="${frame.id}"></textarea>
    </div>
    <div class="frame-card-footer"><span class="frame-source"></span><div class="frame-footer-actions"><button type="button" class="btn btn-ghost-text btn-move-prev" title="Move earlier (Alt + ←)" aria-label="Move earlier">←</button><button type="button" class="btn btn-ghost-text btn-move-next" title="Move later (Alt + →)" aria-label="Move later">→</button>
      <button type="button" class="btn btn-ghost-text btn-duplicate-frame" data-frame-id="${frame.id}" title="Duplicate frame" aria-label="Duplicate frame">
        ${uiIcon("copy")}
      </button>
      <button type="button" class="btn btn-danger-text btn-delete-frame" data-frame-id="${frame.id}" title="Delete frame" aria-label="Delete frame">
        ${uiIcon("trash")}
      </button>
    </div></div>
  `:`
    <div class="frame-card-header">
      <div class="frame-number">
        <span class="drag-handle" title="Glisser pour réorganiser">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="5" cy="4" r="1.2" fill="currentColor"/>
            <circle cx="11" cy="4" r="1.2" fill="currentColor"/>
            <circle cx="5" cy="8" r="1.2" fill="currentColor"/>
            <circle cx="11" cy="8" r="1.2" fill="currentColor"/>
            <circle cx="5" cy="12" r="1.2" fill="currentColor"/>
            <circle cx="11" cy="12" r="1.2" fill="currentColor"/>
          </svg>
        </span>
        <span class="frame-index">${String(index + 1).padStart(2,'0')}</span>
      </div>
      <span class="frame-status"></span>
    </div>
    <div class="frame-image-area ${hasImage ? 'has-image' : 'empty'}" data-frame-id="${frame.id}">
      ${hasImage
        ? (uiLanguage==='en'?`<img ${frameDisplayUrl(frame) ? `src="${frameDisplayUrl(frame)}"` : ''} alt="Frame ${index + 1}" draggable="false" />
           <div class="frame-image-actions">
             <button type="button" class="frame-image-action btn-replace-image" data-frame-id="${frame.id}" title="Replace image" aria-label="Replace image">${uiIcon("replace")}</button>
             <button type="button" class="frame-image-action btn-preview-image" data-frame-id="${frame.id}" title="Enlarge" aria-label="Enlarge">${uiIcon("expand")}</button>
             <button type="button" class="frame-image-action danger btn-remove-image" data-frame-id="${frame.id}" title="Remove image" aria-label="Remove image">${uiIcon("close")}</button>
           </div>`:`<img ${frameDisplayUrl(frame) ? `src="${frameDisplayUrl(frame)}"` : ''} alt="Frame ${index + 1}" draggable="false" />
           <div class="frame-image-actions">
             <button type="button" class="frame-image-action btn-replace-image" data-frame-id="${frame.id}" title="Remplacer l'image" aria-label="Remplacer l'image">${uiIcon("replace")}</button>
             <button type="button" class="frame-image-action btn-preview-image" data-frame-id="${frame.id}" title="Agrandir" aria-label="Agrandir">${uiIcon("expand")}</button>
             <button type="button" class="frame-image-action danger btn-remove-image" data-frame-id="${frame.id}" title="Retirer l'image" aria-label="Retirer l'image">${uiIcon("close")}</button>
           </div>`)
        : (uiLanguage==='en'?`<div class="placeholder">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M16 10v12M10 16h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              <rect x="4" y="4" width="24" height="24" rx="3" stroke="currentColor" stroke-width="1.5"/>
            </svg>
            <p>Click or drop an image</p>
          </div>`:`<div class="placeholder">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M16 10v12M10 16h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              <rect x="4" y="4" width="24" height="24" rx="3" stroke="currentColor" stroke-width="1.5"/>
            </svg>
            <p>Cliquez ou glissez une image</p>
          </div>`)}
    </div>
    <div class="frame-description">
      <div class="frame-desc-tabs">
        <button type="button" class="desc-tab" data-tab="action">Action</button>
        <button type="button" class="desc-tab" data-tab="vo">Voix off</button>
      </div>
      <textarea aria-label="Action de la frame ${index + 1}" class="desc-action" placeholder="Description de l'animation…" data-frame-id="${frame.id}"></textarea>
      <textarea aria-label="Voix off de la frame ${index + 1}" class="desc-vo hidden" placeholder="Texte de la voix off…" data-frame-id="${frame.id}"></textarea>
    </div>
    <div class="frame-card-footer"><span class="frame-source"></span><div class="frame-footer-actions"><button type="button" class="btn btn-ghost-text btn-move-prev" title="Déplacer avant (Alt + ←)" aria-label="Déplacer avant">←</button><button type="button" class="btn btn-ghost-text btn-move-next" title="Déplacer après (Alt + →)" aria-label="Déplacer après">→</button>
      <button type="button" class="btn btn-ghost-text btn-duplicate-frame" data-frame-id="${frame.id}" title="Dupliquer la frame" aria-label="Dupliquer la frame">
        ${uiIcon("copy")}
      </button>
      <button type="button" class="btn btn-danger-text btn-delete-frame" data-frame-id="${frame.id}" title="Supprimer la frame" aria-label="Supprimer la frame">
        ${uiIcon("trash")}
      </button>
    </div></div>
  `);

  const sourceLabel = card.querySelector(".frame-source");
  sourceLabel.textContent = frame.sourceFilename || tr("Sans visuel source");
  sourceLabel.title = frame.sourceFilename || "";
  card.querySelector(".btn-move-prev").disabled = index === 0;
  card.querySelector(".btn-move-next").disabled = index === frames.length - 1;
  card.querySelector(".btn-move-prev").addEventListener("click", e => { e.stopPropagation(); moveFrame(frame.id, -1); });
  card.querySelector(".btn-move-next").addEventListener("click", e => { e.stopPropagation(); moveFrame(frame.id, 1); });
  updateCardStatus(card, frame);

  const taAction = card.querySelector('.desc-action');
  const taVo     = card.querySelector('.desc-vo');
  taAction.value = frame.description || '';
  taVo.value     = frame.voiceover   || '';

  const activeTab = frame.activeTab || globalNoteMode;
  frame.activeTab=activeTab;
  card.querySelectorAll('.desc-tab').forEach(b => { b.classList.toggle('active', b.dataset.tab === activeTab); b.setAttribute('aria-pressed', b.dataset.tab === activeTab); });
  taAction.classList.toggle('hidden', activeTab !== 'action');
  taVo.classList.toggle('hidden',     activeTab !== 'vo');

  const setupTextHistory = (ta, field, label) => {
    ta.addEventListener('focus', () => {
      textEditSnapshots.set(`${frame.id}:${field}`, { snapshot: captureEditorSnapshot(), value: ta.value, label });
      selectFrame(frame.id);
    });
    ta.addEventListener('blur', () => {
      const key = `${frame.id}:${field}`;
      const entry = textEditSnapshots.get(key);
      textEditSnapshots.delete(key);
      if (entry && entry.value !== ta.value) pushHistory(entry.label, entry.snapshot);
    });
  };
  setupTextHistory(taAction, 'description', tr("Modification action"));
  setupTextHistory(taVo, 'voiceover', tr("Modification voix off"));

  taAction.addEventListener('input', () => {
    const f = frames.find((fr) => fr.id === frame.id);
    if (f) { f.description = taAction.value; updateCardStatus(card, f); syncWorkspace(false); scheduleSave(); }
  });
  taVo.addEventListener('input', () => {
    const f = frames.find((fr) => fr.id === frame.id);
    if (f) { f.voiceover = taVo.value; updateCardStatus(card, f); syncWorkspace(false); scheduleSave(); }
  });

  card.querySelectorAll('.desc-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      (frames.find(f => f.id === frame.id) || frame).activeTab = tab;syncGlobalNoteMode();
      card.querySelectorAll('.desc-tab').forEach(b => { b.classList.toggle('active', b.dataset.tab === tab); b.setAttribute('aria-pressed', b.dataset.tab === tab); });
      taAction.classList.toggle('hidden', tab !== 'action');
      taVo.classList.toggle('hidden',     tab !== 'vo');
      if (motionOK()) (tab === 'vo' ? taVo : taAction).animate(moving({ opacity:0, transform:'translateY(4px)' }, { opacity:1, transform:'none' }), { duration:180, easing:EASE_UI });
    });
  });

  // Clic sur zone vide → file picker pour cette frame
  if (!hasImage) {
    const area = card.querySelector('.frame-image-area');
    area.tabIndex = 0;
    area.setAttribute('role', 'button');
    area.setAttribute('aria-label', tr("Importer une image pour la frame {0}",index + 1));
    area.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); area.click(); } });
    area.addEventListener('click', () => {
      pendingFrameTarget = frame.id;
      fileInput.click();
    });
  }

  decorateFrame(card, frame, index);
  Object.assign(card, { _image:frame.objectUrl || '', _sketch:!!frame.sketch, _language:uiLanguage, _index:index, _count:frames.length });
  return card;
}

function initSortable() {
  if (sortable) {sortable.destroy();sortable=null;}
  sortable=Sortable.create(frameList,{
    handle:'.drag-handle',draggable:'.frame-card',filter:'input,textarea,button',preventOnFilter:false,
    forceFallback:true,fallbackOnBody:true,fallbackTolerance:3,animation:200,easing:EASE_TRAVEL,ghostClass:'sortable-ghost',chosenClass:'sortable-chosen',
    onStart:()=>document.activeElement?.blur(),
    onEnd:event=>{
      const order=[...frameList.querySelectorAll('.frame-card')].map(el=>el.dataset.frameId);
      const dragged=event.item.dataset.frameId;
      if(selectedFrameIds.has(dragged) && selectedFrameIds.size>1){
        const before=order.slice(order.indexOf(dragged)+1).find(id=>!selectedFrameIds.has(id))||null;
        moveSelectedFrames(before);renderFrames();return;
      }
      if(order.every((id,i)=>frames[i]?.id===id))return;
      pushHistory(tr("Réorganisation des frames"));
      const map=new Map(frames.map(f=>[f.id,f]));frames=order.map(id=>map.get(id)).filter(Boolean);
      updateFrameNumbers();scheduleSave();
    }
  });
}


function updateFrameNumbers() {
  frameList.querySelectorAll('.frame-card[data-frame-id]').forEach(labelFrameCard);
  syncWorkspace();
}

function labelFrameCard(card, i) {
    if (card._index === i && card._count === frames.length) return;
    card._index = i; card._count = frames.length;
    const indexLabel = card.querySelector('.frame-index');
    if (indexLabel) rollText(indexLabel, String(i + 1).padStart(2, '0'), indexLabel._rollValue ?? indexLabel.textContent);
    card.setAttribute('aria-label', `Frame ${i + 1}`);
    card.querySelector('.frame-image-area.empty')?.setAttribute('aria-label', tr("Importer une image pour la frame {0}",i + 1));
    card.querySelector('.frame-check')?.setAttribute('aria-label', tr("Sélectionner la frame {0}",i+1));
    card.querySelector('.desc-action').setAttribute('aria-label', tr("Action de la frame {0}",i + 1));
    card.querySelector('.desc-vo').setAttribute('aria-label', tr("Voix off de la frame {0}",i + 1));
    const img = card.querySelector('.frame-image-area img');
    if (img) img.alt = `Frame ${i + 1}`;
    card.querySelector('.btn-move-prev').disabled = i === 0;
    card.querySelector('.btn-move-next').disabled = i === frames.length - 1;
}

function makeFrame(imageData = null, sourceFilename = '') {
  const frame = {
    id: createLocalId(),
    stableRef: createLocalId(),
    sourceFilename: sourceFilename || '',
    description: '',
    voiceover: '',
    duration: null,
    shot: '',
    sketch: null,
    activeTab: globalNoteMode,
    imageBlob: imageData?.blob ?? null,
    imageMimeType: imageData?.mimeType ?? null,
    objectUrl: null,
    imageDirty: !!imageData,
  };
  if (frame.imageBlob) {
    frame.objectUrl = blobToObjectUrl(frame.imageBlob);
    objectUrls.set(frame.id, frame.objectUrl);
  }
  return frame;
}

function addFrame(imageData = null, sourceFilename = '', options = {}) {
  if (frames.length >= MAX_FRAMES) {showToast(tr("2 000 frames maximum par projet"));return null;}
  document.activeElement?.blur();
  if (!options.skipHistory) pushHistory(tr("Ajout de frame"));
  const frame = makeFrame(imageData, sourceFilename);
  frames.push(frame);
  selectedFrameId = frame.id;
  renderFrames();
  initSortable();
  scheduleSave();

  requestAnimationFrame(() => {
    const el = frameList.querySelector(`[data-frame-id="${frame.id}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  return frame;
}

function deleteFrame(id) {
  pushHistory(tr("Suppression de frame"));
  revokeUrl(id);
  frames = frames.filter((f) => f.id !== id);
  if (selectedFrameId === id) selectedFrameId = null;
  renderFrames();
  initSortable();
  scheduleSave();
}

function duplicateFrame(id) {
  const source = frames.find((f) => f.id === id);
  if (!source) return;
  if (frames.length >= MAX_FRAMES) {showToast(tr("2 000 frames maximum par projet"));return;}
  pushHistory(tr("Duplication de frame"));

  const frame = {
    id: createLocalId(),
    stableRef: createLocalId(),
    sourceFilename: '', // évite qu'une mise à jour par nom remplace aussi une duplication
    description: source.description,
    voiceover: source.voiceover || '',
    duration: source.duration || null,
    shot: source.shot || '',
    sketch: cloneSketch(source.sketch),
    activeTab: source.activeTab || globalNoteMode,
    imageBlob: source.imageBlob,
    imageMimeType: source.imageMimeType,
    objectUrl: null,
    imageDirty: !!source.imageBlob,
  };

  if (source.imageBlob) {
    frame.objectUrl = blobToObjectUrl(source.imageBlob);
    objectUrls.set(frame.id, frame.objectUrl);
  }

  const idx = frames.findIndex((f) => f.id === id);
  frames.splice(idx + 1, 0, frame);
  selectedFrameId = frame.id;
  renderFrames();
  initSortable();
  scheduleSave();
  showToast(tr("Frame dupliquée"));
}

function setFrameImage(frameId, imageData, sourceFilename = '', options = {}) {
  const frame = frames.find((f) => f.id === frameId);
  if (!frame) return;
  if (!options.skipHistory) pushHistory(tr("Remplacement image"));

  revokeUrl(frameId);
  frame.sketch=null;
  frame.imageBlob = imageData.blob;
  frame.imageMimeType = imageData.mimeType;
  frame.sourceFilename = sourceFilename || frame.sourceFilename || '';
  frame.objectUrl = blobToObjectUrl(imageData.blob);
  frame.imageDirty = true;
  objectUrls.set(frameId, frame.objectUrl);
  selectedFrameId = frameId;

  if (options.deferRender) return;
  renderFrames();
  initSortable();
  scheduleSave();
}

function removeFrameImage(frameId) {
  const frame = frames.find(f => f.id === frameId);
  if (!frame || !frame.imageBlob) return;
  pushHistory(tr("Retrait image"));
  revokeUrl(frameId);
  frame.sketch=null;
  frame.imageBlob = null;
  frame.imageMimeType = null;
  frame.sourceFilename = '';
  frame.objectUrl = null;
  frame.imageDirty = false;
  selectedFrameId = frameId;
  renderFrames();
  initSortable();
  scheduleSave();
}

function sortFilesNaturally(files) {
  return [...files].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
}

function getUniqueFilenameTargets() {
  const counts = new Map();
  for (const f of frames) {
    const key = (f.sourceFilename || '').trim().toLocaleLowerCase();
    if (key) counts.set(key, (counts.get(key) || 0) + 1);
  }
  const map = new Map();
  for (const f of frames) {
    const key = (f.sourceFilename || '').trim().toLocaleLowerCase();
    if (key && counts.get(key) === 1) map.set(key, f.id);
  }
  return map;
}

let importCancelled = false;
let pdfRangeResolver = null;
const MAX_FRAMES = 2000;
const SOURCE_MAX_PX = 2400;
const MAX_IMPORT_BYTES = 200 * 1024 * 1024;

function fitRasterSize(width, height, limit = SOURCE_MAX_PX) {
  if (!(width > 0 && height > 0) || !Number.isFinite(width * height) || width * height > 60000000) throw new Error(tr("Dimensions trop grandes ou invalides (60 mégapixels maximum)."));
  const scale = Math.min(1, limit / Math.max(width, height));
  return {width:Math.max(1,Math.round(width*scale)),height:Math.max(1,Math.round(height*scale)),scale};
}
function canvasToPngBlob(canvas) {
  return new Promise((resolve,reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error(tr("Conversion impossible"))), 'image/png'));
}
async function renderPdfSourcePage(pdf, pageNumber) {
  const page = await pdf.getPage(pageNumber);
  try {
    const base = page.getViewport({scale:1});
    if (!(base.width > 0 && base.height > 0) || !Number.isFinite(base.width * base.height)) throw new Error(tr("Dimensions de page invalides."));
    const viewport = page.getViewport({scale:SOURCE_MAX_PX / Math.max(base.width,base.height)});
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1,Math.round(viewport.width)); canvas.height = Math.max(1,Math.round(viewport.height));
    const ctx = canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
    await page.render({canvasContext:ctx,viewport}).promise;
    return {blob:await canvasToPngBlob(canvas),mimeType:'image/png'};
  } finally { page.cleanup(); }
}
async function pdfToImageBlob(file) {
  const lib = await getPdfJs();
  const pdf = await lib.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise;
  try { return await renderPdfSourcePage(pdf,1); } finally { await pdf.destroy(); }
}
async function svgToRasterBlob(file) {
  // SVG stays an image document: scripts, foreign objects and remote references are rejected.
  const xml = new DOMParser().parseFromString(await file.text(),'image/svg+xml');
  if (xml.querySelector('parsererror') || xml.documentElement.localName !== 'svg') throw new Error(tr("SVG invalide."));
  if (xml.querySelector('script, foreignObject')) throw new Error(tr("Exportez ce SVG sans script ni contenu HTML."));
  for (const element of xml.querySelectorAll('*')) {
    for (const attr of element.attributes) {
      if (/^on/i.test(attr.name)) element.removeAttribute(attr.name);
      if (/(^|:)href$/i.test(attr.name) && !/^#|^data:image\/(png|jpeg|webp);base64,/i.test(attr.value.trim())) throw new Error(tr("Ce SVG utilise une ressource externe. Incorporez-la ou exportez en PNG."));
    }
  }
  const svgSource = new XMLSerializer().serializeToString(xml);
  const externalStyles = /@import/i.test(svgSource) || [...svgSource.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)].some(match => !/^(#|data:image\/(png|jpeg|webp);base64,)/i.test(match[2].trim()));
  if (externalStyles) throw new Error(tr("Ce SVG utilise une ressource externe. Incorporez-la ou exportez en PNG."));
  const blob = new Blob([svgSource],{type:'image/svg+xml'});
  const url = URL.createObjectURL(blob);
  try {
    const img = await loadImage(url);
    const size = fitRasterSize(img.naturalWidth || 1920,img.naturalHeight || 1080);
    const canvas = document.createElement('canvas');canvas.width=size.width;canvas.height=size.height;
    const ctx = canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,size.width,size.height);ctx.drawImage(img,0,0,size.width,size.height);
    return {blob:await canvasToPngBlob(canvas),mimeType:'image/png'};
  } finally { URL.revokeObjectURL(url); }
}
function parsePageRange(value, total, single = false) {
  const input = String(value || '').trim().replace(/[–—]/g,'-');
  if (!input) throw new Error(tr("Indiquez au moins une page."));
  const pages = new Set();
  for (const part of input.split(',')) {
    const match = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) throw new Error(tr("Utilisez des numéros ou des plages : 1-4, 7, 9."));
    const start = Number(match[1]), end = Number(match[2] || match[1]);
    if (start < 1 || end < start || end > total) throw new Error(tr("Choisissez des pages entre 1 et {0}, dans l’ordre croissant.",total));
    if (end-start+1 > MAX_FRAMES) throw new Error(tr("Importez au maximum 2 000 pages à la fois."));
    for (let page=start;page<=end;page++) pages.add(page);
    if (pages.size > MAX_FRAMES) throw new Error(tr("Importez au maximum 2 000 pages à la fois."));
  }
  if (single && pages.size !== 1) throw new Error(tr("Choisissez une seule page pour remplacer cette frame."));
  return [...pages].sort((a,b)=>a-b);
}
function choosePdfPages(file, total, single = false) {
  if (total === 1) return Promise.resolve([1]);
  const modal=document.getElementById('pdf-import-modal');
  document.getElementById('pdf-import-filename').textContent=file.name;
  document.getElementById('pdf-import-count').textContent=single ? tr("{0} pages · remplace une frame",total) : tr("{0} pages",total);
  document.getElementById('pdf-import-help').textContent=single ? tr("Indiquez le numéro de la page à utiliser pour cette frame.") : tr("Exemple : 1–4, 7, 9. Une page devient une frame, dans l’ordre du PDF.");
  document.getElementById('pdf-import-range').value=single ? '1' : `1-${total}`;
  document.getElementById('pdf-import-all').classList.toggle('hidden',single);
  document.getElementById('pdf-import-error').textContent='';
  modal.dataset.total=total;modal.dataset.single=String(single);modal.style.display='flex';
  requestAnimationFrame(()=>{document.getElementById('pdf-import-range').focus();document.getElementById('pdf-import-range').select();});
  return new Promise(resolve=>{pdfRangeResolver=resolve;});
}
function finishPdfRange(cancel = false) {
  const modal=document.getElementById('pdf-import-modal');
  let value=null;
  if (!cancel) {
    try { value=parsePageRange(document.getElementById('pdf-import-range').value,Number(modal.dataset.total),modal.dataset.single==='true'); }
    catch(error){document.getElementById('pdf-import-error').textContent=error.message;document.getElementById('pdf-import-range').focus();return;}
  }
  modal.style.display='none';const resolve=pdfRangeResolver;pdfRangeResolver=null;resolve?.(value);
}
async function importFrameFiles(fileList, targetFrameId = null) {
  if (!currentProject) return;
  if (assetImportBusy) { showToast(tr("Un import est déjà en cours")); return; }
  const origin=currentProject, token=loadToken;
  const alive=()=>currentProject===origin && loadToken===token && !importCancelled;
  assetImportBusy=true;importCancelled=false;setImportProgress(tr("Préparation des images…"));
  try {
    const all=sortFilesNaturally([...fileList]);
    const accepted=all.filter(isAcceptedFile);
    if (!accepted.length) {showToast(tr("Format non pris en charge"));return;}
    const files=targetFrameId ? accepted.slice(0,1) : accepted;
    const prepared=[],errors=all.filter(f=>!isAcceptedFile(f)).map(f=>`${f.name} : format non pris en charge.`);
    for (const [fileIndex,file] of files.entries()) {
      if (!alive()) return;
      setImportProgress(tr("Fichier {0} / {1}",fileIndex+1,files.length));
      try {
        if (file.size > MAX_FILE_SIZE) throw new Error(tr("25 Mo maximum par fichier."));
        if (file.type==='application/pdf' || /\.pdf$/i.test(file.name)) {
          const lib=await getPdfJs();
          const pdf=await lib.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise;
          try {
            if (!alive()) return;
            const pages=await choosePdfPages(file,pdf.numPages,!!targetFrameId);
            if (!pages) {importCancelled=true;showToast(tr("Import annulé. Aucune frame modifiée."));return;}
            if (!alive()) return;
            if (prepared.length+pages.length>MAX_FRAMES) throw new Error('2 000 frames maximum par import.');
            // Commit this PDF only after every chosen page has been rendered successfully.
            const pdfPrepared=[];
            for (const pageNumber of pages) {
              if (!alive()) return;
              setImportProgress(`PDF · page ${pageNumber} / ${pdf.numPages}`);
              const imageData=await renderPdfSourcePage(pdf,pageNumber);
              if ([...prepared,...pdfPrepared].reduce((sum,item)=>sum+item.imageData.blob.size,0)+imageData.blob.size > MAX_IMPORT_BYTES) throw new Error(tr("Cet import dépasse 200 Mo d’images. Importez moins de pages à la fois."));
              pdfPrepared.push({name:pdf.numPages===1 ? file.name : `${file.name} · p.${String(pageNumber).padStart(3,'0')}`,imageData});
            }
            prepared.push(...pdfPrepared);
          } finally {await pdf.destroy();}
        } else prepared.push({name:file.name,imageData:await fileToImageBlob(file)});
      } catch(error) {errors.push(`${file.name} : ${error.name==='PasswordException' ? tr("PDF protégé par mot de passe. Exportez une copie accessible.") : error.message || 'fichier illisible'}`);}
      if (prepared.reduce((sum,item)=>sum+item.imageData.blob.size,0)>MAX_IMPORT_BYTES) throw new Error(tr("Cet import dépasse 200 Mo d’images. Aucun changement effectué."));
      if (prepared.length>MAX_FRAMES) throw new Error('2 000 frames maximum par import.');
    }
    if (!alive()) return;
    if (targetFrameId && !frames.some(f=>f.id===targetFrameId)) {showToast(tr("La frame de destination a été supprimée"));return;}
    if (!prepared.length) {await askStudio({title:tr("Aucune image importée"),message:errors.join('\n'),confirm:tr("Fermer"),cancel:tr("Retour")});return;}
    const targets=getUniqueFilenameTargets();
    const matched=prepared.filter(f=>targets.has(f.name.trim().toLocaleLowerCase()));
    let smartUpdate=false;
    if (!targetFrameId && matched.length) {
      const decision=await askStudio({title:tr("Mettre à jour les visuels ?"),message:plural(matched.length,"{0} image correspond à une source existante. La mise à jour conserve les annotations et l’ordre. Les autres fichiers deviennent de nouvelles frames.","{0} images correspondent à des sources existantes. La mise à jour conserve les annotations et l’ordre. Les autres fichiers deviennent de nouvelles frames."),confirm:tr("Mettre à jour"),alternate:tr("Ajouter des frames"),cancel:tr("Annuler l’import")});
      if (decision===false || !alive()) return;
      smartUpdate=decision===true;
    }
    const updates=new Set();
    const plan=prepared.map(item=>{const id=targetFrameId || (smartUpdate ? targets.get(item.name.trim().toLocaleLowerCase()) : null);if(id && updates.has(id)) return {...item,id:null};if(id)updates.add(id);return {...item,id};});
    if (frames.length+plan.filter(item=>!item.id).length>MAX_FRAMES) throw new Error(tr("Le projet dépasserait 2 000 frames. Aucun changement effectué."));
    pushHistory(targetFrameId ? tr("Remplacement image") : smartUpdate ? tr("Mise à jour des visuels") : tr("Import de frames"));
    let added=0,updated=0;
    for (const item of plan) {
      if (item.id) {setFrameImage(item.id,item.imageData,item.name,{skipHistory:true,deferRender:true});updated++;}
      else {frames.push(makeFrame(item.imageData,item.name));added++;}
    }
    if(added)selectedFrameId=frames.at(-1)?.id;
    renderFrames();initSortable();scheduleSave();
    showToast([added?plural(added,"{0} frame ajoutée","{0} frames ajoutées"):null,updated?plural(updated,"{0} visuel mis à jour","{0} visuels mis à jour"):null,errors.length?plural(errors.length,"{0} fichier ignoré","{0} fichiers ignorés"):null].filter(Boolean).join(' · '));
    if(errors.length)await askStudio({title:tr("Import partiel"),message:'Les autres visuels ont été importés.\n\n'+errors.join('\n'),confirm:tr("Continuer"),cancel:tr("Fermer")});
  } catch(error) {showToast(tr("Import impossible : ")+error.message);}
  finally {assetImportBusy=false;setImportProgress('');}
}


// ── File drag & drop ───────────────────────────────────────
function isEditorOpen() { return !viewEditor.classList.contains('hidden'); }
function isFileDrag(e) {
  const types = e.dataTransfer?.types;
  return types ? [...types].includes('Files') : false;
}
function showDragHint() { editorMain?.classList.add('is-file-dragging'); }
function hideDragHint() {
  editorMain?.classList.remove('is-file-dragging');
  clearFrameDragHighlight();
}
function clearFrameDragHighlight() {
  frameList.querySelectorAll('.frame-image-area.drag-over').forEach(el => el.classList.remove('drag-over'));
}

function setupGlobalDrop() {
  // Empêche l'ouverture du fichier par le navigateur si on lâche hors éditeur
  window.addEventListener('dragover', (e) => {
    if (!isEditorOpen() || !isFileDrag(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }, true);
  window.addEventListener('drop', (e) => {
    if (!isEditorOpen() || !isFileDrag(e)) return;
    e.preventDefault();
  }, true);

  viewEditor.addEventListener('dragenter', (e) => {
    if (!isFileDrag(e)) return;
    showDragHint();
  });

  viewEditor.addEventListener('dragover', (e) => {
    if (!isFileDrag(e)) return;
    e.preventDefault();
    const frameArea = e.target.closest('.frame-image-area');
    clearFrameDragHighlight();
    if (frameArea) frameArea.classList.add('drag-over');
  });

  viewEditor.addEventListener('dragleave', (e) => {
    if (!isFileDrag(e)) return;
    if (!viewEditor.contains(e.relatedTarget)) hideDragHint();
    clearFrameDragHighlight();
  });

  viewEditor.addEventListener('drop', async (e) => {
    if (!isFileDrag(e)) return;
    e.preventDefault();
    hideDragHint();
    const files = [...e.dataTransfer.files];
    if (files.length === 0) return;
    const frameArea = e.target.closest('.frame-image-area');
    if (frameArea) {
      await importFrameFiles(files, frameArea.dataset.frameId);
      return;
    }
    await importFrameFiles(files);
  });

  document.addEventListener('dragend', hideDragHint);
}

// ── Autosave ───────────────────────────────────────────────
function updateSaveIndicator() {
  if (!currentProject) return;
  showSaveProblem();
  const pending = dirtyRevision > savedRevision || !!saveTimeout || !!saveInFlight;
  hasPendingSave = pending || !!saveFailed;
  saveIndicator.classList.toggle('saving', pending && !saveFailed);
  saveIndicator.classList.toggle('error', !!saveFailed);
  if (saveFailed) {
    saveIndicator.textContent = tr("Erreur sauvegarde · cliquer pour réessayer");
    saveIndicator.title = saveFailed.message || tr("Erreur de sauvegarde");
  } else if (pending) {
    saveIndicator.textContent = tr("Sauvegarde…");
    saveIndicator.title = tr("Enregistré dans ce navigateur. Exportez une copie pour une sauvegarde indépendante.");
  } else {
    saveIndicator.textContent = tr("Enregistré ici");
    saveIndicator.title = '';
  }
}

function snapshotForSave() {
  currentProject.name = projectNameInput.value.trim() || DEFAULT_PROJECT_NAME;
  const projectSnapshot = { ...currentProject };
  delete projectSnapshot.coverObjectUrl;
  delete projectSnapshot.backCoverObjectUrl;
  const frameSnapshot = frames.map(f => ({
    id: f.id,
    stableRef: f.stableRef || f.id,
    sourceFilename: f.sourceFilename || '',
    description: f.description || '',
    voiceover: f.voiceover || '',
    duration: parseDuration(f.duration),
    shot: cleanShot(f.shot),
    sketch: cloneSketch(f.sketch),
    imageBlob: f.imageBlob || null,
    imageMimeType: f.imageMimeType || null,
    imageDirty: !!f.imageDirty,
  }));
  return { projectSnapshot, frameSnapshot };
}

async function runSaveQueue() {
  if (!currentProject) return true;
  if (saveInFlight) {
    await saveInFlight;
    if (dirtyRevision > savedRevision) return runSaveQueue();
    return true;
  }
  if (dirtyRevision <= savedRevision && !saveFailed) {
    updateSaveIndicator();
    return true;
  }

  const revision = dirtyRevision;
  const { projectSnapshot, frameSnapshot } = snapshotForSave();
  saveFailed = null;
  updateSaveIndicator();

  saveInFlight = (async () => {
    await saveProject(projectSnapshot, frameSnapshot);
    if (currentProject?.id === projectSnapshot.id) { currentProject.storeRevision = projectSnapshot.storeRevision; currentProject.updatedAt = projectSnapshot.updatedAt; }
    // Storage now holds exactly this snapshot's images; anything that changed
    // during the transaction stays marked for the next save.
    if (currentProject?.id === projectSnapshot.id) { rememberStoredImages(frameSnapshot); refreshImageDirtiness(); }
    savedRevision = Math.max(savedRevision, revision);
  })();

  try {
    await saveInFlight;
  } catch (err) {
    saveFailed = err || new Error(tr("Erreur de sauvegarde"));
    console.error('saveProject error:', err);
    updateSaveIndicator();
    throw saveFailed;
  } finally {
    saveInFlight = null;
    updateSaveIndicator();
  }

  if (dirtyRevision > savedRevision) return runSaveQueue();
  return true;
}

function scheduleSave() {
  if (!currentProject) return;
  currentProject.contentRevision = (currentProject.contentRevision || 0) + 1;
  dirtyRevision += 1;
  syncBackupStatus();
  saveFailed = null;
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    saveTimeout = null;
    runSaveQueue().catch(() => {});
  }, 400);
  updateSaveIndicator();
}

async function flushSave() {
  if (!currentProject) return true;
  clearTimeout(saveTimeout);
  saveTimeout = null;
  currentProject.name = projectNameInput.value.trim() || DEFAULT_PROJECT_NAME;
  if (dirtyRevision <= savedRevision && !saveFailed) {
    updateSaveIndicator();
    return true;
  }
  return runSaveQueue();
}

// ── Events ─────────────────────────────────────────────────
function bindEvents() {
  // ── New project modal ──
  (function setupNewProject() {
    const modal = document.getElementById('format-modal');
    const choices = modal.querySelectorAll('.format-choice');
    const confirmBtn = document.getElementById('format-modal-confirm');
    let selectedRatio = DEFAULT_RATIO;
    let creating = false;

    choices.forEach(ch => ch.addEventListener('click', () => {
      choices.forEach(c => c.classList.remove('selected'));
      ch.classList.add('selected');
      choices.forEach(c => c.setAttribute('aria-pressed', c === ch));
      selectedRatio = ch.dataset.ratio;
    }));

    document.getElementById('btn-new-project').addEventListener('click', () => {
      selectedRatio = DEFAULT_RATIO;
      choices.forEach(c => c.classList.toggle('selected', c.dataset.ratio === DEFAULT_RATIO));
      document.getElementById('new-project-name').value = '';
      document.getElementById('new-project-client').value = '';
      choices.forEach(c => c.setAttribute('aria-pressed', c.dataset.ratio === DEFAULT_RATIO));
      modal.style.display = 'flex';
      document.getElementById('new-project-name').focus();
    });

    document.getElementById('format-modal-cancel').addEventListener('click', () => { modal.style.display = 'none'; });
    modal.addEventListener('click', e => { if (e.target === modal) modal.style.display = 'none'; });

    confirmBtn.addEventListener('click', async () => {
      if (creating) return;
      creating = true;
      confirmBtn.disabled = true;
      modal.style.display = 'none';
      try {
        loadToken++;
        currentProject = await createProject(document.getElementById('new-project-name').value.trim() || DEFAULT_PROJECT_NAME, selectedRatio);
        currentProject.client = document.getElementById('new-project-client').value.trim();
        currentProject.revision = 'V1';
        await saveProject(currentProject, []);
        frames = [];
        resetPreviews();
        rememberStoredImages(frames);
        selectedFrameId = null;
        resetSaveState();
        resetHistory();
        projectNameInput.value = currentProject.name;
        applyFrameRatio(currentProject.frameRatio);
        updateCoverPreview(coverPreview, null, btnDeleteCover);
        updateCoverPreview(backCoverPreview, null, btnDeleteBackCover);
        viewHome.classList.add('hidden');
        viewEditor.classList.remove('hidden');
        renderFrames();
        initSortable();
        initFigmaLink();
        projectNameInput.focus();
        projectNameInput.select();
      } catch (err) {
        showToast(tr("Création impossible : ") + (err.message || 'stockage indisponible'));
      } finally {
        creating = false;
        confirmBtn.disabled = false;
      }
    });

    // Entrée valide
    modal.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); confirmBtn.click(); }
    });
  }());

  // ── Back to home ──
  document.getElementById('btn-back').addEventListener('click', async () => {
    try {
      if (isSavePending()) await flushSave();
      await showHome();
    } catch (err) {
      showToast(tr("Sauvegarde impossible — le projet reste ouvert"));
    }
  });

  // ── Add / import frames ──
  document.getElementById('btn-add-frame').addEventListener('click', () => addFrame());

  document.getElementById('btn-import').addEventListener('click', () => {
    pendingFrameTarget = null;
    fileInput.click();
  });

  fileInput.addEventListener('change', async () => {
    const files = [...fileInput.files];
    fileInput.value = '';
    const target = pendingFrameTarget;
    pendingFrameTarget = null;
    await importFrameFiles(files, target);
  });

  // ── Front cover ──
  document.getElementById('btn-upload-cover').addEventListener('click', () => coverFileInput.click());
  coverFileInput.addEventListener('change', async () => {
    const file = coverFileInput.files[0];
    coverFileInput.value = '';
    if (!file) return;
    if (!isAcceptedFile(file)) { showToast(tr("Format non pris en charge")); return; }
    try {
      const originProject = currentProject;
      const imageData = await fileToPdfSafeCoverBlob(file);
      if (!originProject || currentProject !== originProject) return;
      pushHistory(tr("Modification couverture"));
      if (currentProject.coverObjectUrl) URL.revokeObjectURL(currentProject.coverObjectUrl);
      currentProject.coverBlob = imageData.blob;
      currentProject.coverMimeType = imageData.mimeType;
      currentProject.coverObjectUrl = blobToObjectUrl(imageData.blob);
      updateCoverPreview(coverPreview, currentProject.coverObjectUrl, btnDeleteCover);
      scheduleSave();
      showToast(tr("1ère de couv importée"));
    } catch (err) {
      console.error(err);
      showToast(tr("Import impossible : ") + (err.message || ''));
    }
  });

  btnDeleteCover.addEventListener('click', () => {
    pushHistory(tr("Suppression couverture"));
    if (currentProject.coverObjectUrl) URL.revokeObjectURL(currentProject.coverObjectUrl);
    currentProject.coverBlob = null;
    currentProject.coverMimeType = null;
    currentProject.coverObjectUrl = null;
    updateCoverPreview(coverPreview, null, btnDeleteCover);
    scheduleSave();
    showToast(tr("Couverture par défaut rétablie"));
  });

  // ── Back cover ──
  document.getElementById('btn-upload-back-cover').addEventListener('click', () => backCoverFileInput.click());
  backCoverFileInput.addEventListener('change', async () => {
    const file = backCoverFileInput.files[0];
    backCoverFileInput.value = '';
    if (!file) return;
    if (!isAcceptedFile(file)) { showToast(tr("Format non pris en charge")); return; }
    try {
      const originProject = currentProject;
      const imageData = await fileToPdfSafeCoverBlob(file);
      if (!originProject || currentProject !== originProject) return;
      pushHistory(tr("Modification 4ème de couverture"));
      if (currentProject.backCoverObjectUrl) URL.revokeObjectURL(currentProject.backCoverObjectUrl);
      currentProject.backCoverBlob = imageData.blob;
      currentProject.backCoverMimeType = imageData.mimeType;
      currentProject.backCoverObjectUrl = blobToObjectUrl(imageData.blob);
      updateCoverPreview(backCoverPreview, currentProject.backCoverObjectUrl, btnDeleteBackCover);
      scheduleSave();
      showToast(tr("4ème de couv importée"));
    } catch (err) {
      console.error(err);
      showToast(tr("Import impossible : ") + (err.message || ''));
    }
  });

  btnDeleteBackCover.addEventListener('click', () => {
    pushHistory(tr("Suppression 4ème de couverture"));
    if (currentProject.backCoverObjectUrl) URL.revokeObjectURL(currentProject.backCoverObjectUrl);
    currentProject.backCoverBlob = null;
    currentProject.backCoverMimeType = null;
    currentProject.backCoverObjectUrl = null;
    updateCoverPreview(backCoverPreview, null, btnDeleteBackCover);
    scheduleSave();
    showToast(tr("4ème de couv par défaut rétablie"));
  });

  // ── Project name ──
  let projectNameHistory = null;
  projectNameInput.addEventListener('focus', () => { projectNameHistory = { snapshot: captureEditorSnapshot(), value: projectNameInput.value }; });
  projectNameInput.addEventListener('input', () => {fitProjectName();if(currentProject)currentProject.name=projectNameInput.value.trim()||DEFAULT_PROJECT_NAME;scheduleSave();});
  projectNameInput.addEventListener('blur', () => {
    if (projectNameHistory && projectNameHistory.value !== projectNameInput.value) pushHistory(tr("Renommage du projet"), projectNameHistory.snapshot);
    projectNameHistory = null;
  });

  // ── Import project JSON ──
  document.getElementById('btn-import-project').addEventListener('click', () => projectFileInput.click());
  projectFileInput.addEventListener('change', async () => {
    const file = projectFileInput.files[0];
    projectFileInput.value = '';
    if (!file) return;
    try {
      const { project, frames: imported } = await importProjectFile(file);
      // Reconstruire object URLs
      loadToken++;
      currentProject = project;
      if (currentProject.coverBlob) {
        currentProject.coverObjectUrl = blobToObjectUrl(currentProject.coverBlob);
      }
      if (currentProject.backCoverBlob) {
        currentProject.backCoverObjectUrl = blobToObjectUrl(currentProject.backCoverBlob);
      }
      frames = imported.map((f) => ({
        ...f,
        stableRef: f.stableRef || f.id,
        sourceFilename: f.sourceFilename || '',
        objectUrl: f.imageBlob ? blobToObjectUrl(f.imageBlob) : null,
      }));
      for (const f of frames) {
        if (f.objectUrl) objectUrls.set(f.id, f.objectUrl);
      }
      resetPreviews();
      rememberStoredImages(frames);

      projectNameInput.value = currentProject.name;
      applyFrameRatio(currentProject.frameRatio);
      updateCoverPreview(coverPreview, currentProject.coverObjectUrl, btnDeleteCover);
      updateCoverPreview(backCoverPreview, currentProject.backCoverObjectUrl, btnDeleteBackCover);

      viewHome.classList.add('hidden');
      viewEditor.classList.remove('hidden');
      selectedFrameId = null;
      resetSaveState();
      resetHistory();
      renderFrames();
      initSortable();
      initFigmaLink();
      showToast(tr("Projet importé"));
    } catch (err) {
      console.error(err);
      showToast(tr("Fichier projet invalide : ") + (err.message || ''));
    }
  });

  // ── Export JSON ──
  document.getElementById('btn-export-project').addEventListener('click', async () => {
    if (!currentProject) return;
    try {
      if (isSavePending()) await flushSave().catch(() => {});
      const snapshot = snapshotForSave();
      await exportProjectFile(snapshot.projectSnapshot, snapshot.frameSnapshot);
      storePreference('storyboard-backup:' + snapshot.projectSnapshot.id, JSON.stringify({ revision:snapshot.projectSnapshot.contentRevision || 0, at:Date.now() }));
      syncBackupStatus();
      showToast(tr("Copie du projet exportée avec ses images et ses textes"));
    } catch (err) {
      console.error(err);
      showToast(tr("Erreur export projet : ") + (err.message || ''));
    }
  });

  document.getElementById('btn-export-pdf').addEventListener('click',openPdfPreview);

  setupGlobalDrop();

  btnUndo.addEventListener('click', undo);
  btnRedo.addEventListener('click', redo);
  saveIndicator.addEventListener('click', () => {
    if (saveFailed) flushSave().then(() => showToast(tr("Sauvegarde rétablie"))).catch(() => showToast(tr("Nouvel échec de sauvegarde")));
  });

  frameList.addEventListener('dblclick', (e) => {
    const area = e.target.closest('.frame-image-area.has-image');
    if (area && !e.target.closest('button')) openImagePreview(area.dataset.frameId);
  });

  document.addEventListener('paste', async (e) => {
    if (!isEditorOpen()) return;
    if (hasOpenDialog()) return;
    const typing = e.target && (e.target.matches?.('input, textarea, select') || e.target.isContentEditable);
    if (typing) return;
    const item = [...(e.clipboardData?.items || [])].find(it => it.type.startsWith('image/'));
    if (!item) return;
    const file = item.getAsFile();
    if (!file) return;
    e.preventDefault();
    try {
      const originProject = currentProject;
      const targetId = selectedFrameId;
      const data = await fileToImageBlob(file);
      if (!originProject || currentProject !== originProject) return;
      if (targetId && !frames.some(f => f.id === targetId)) return;
      const replacing = !!targetId;
      if (replacing) setFrameImage(targetId, data, file.name || 'clipboard.png');
      else addFrame(data, file.name || 'clipboard.png');
      showToast(replacing ? tr("Image collée dans la frame") : tr("Image collée dans une nouvelle frame"));
    } catch (err) {
      showToast(tr("Collage impossible : ") + (err.message || ''));
    }
  });

  document.getElementById('image-preview-close').addEventListener('click', closeImagePreview);
  document.getElementById('image-preview-prev').addEventListener('click', () => stepImagePreview(-1));
  document.getElementById('image-preview-next').addEventListener('click', () => stepImagePreview(1));
  imagePreviewModal.addEventListener('click', e => { if (e.target === imagePreviewModal) closeImagePreview(); });

  // ── Frame actions (delegation, bubble phase) ──
  viewEditor.addEventListener('click', (e) => {
    const card = e.target.closest('.frame-card');
    if (card) selectFrame(card.dataset.frameId);

    const replace = e.target.closest('.btn-replace-image');
    if (replace) {
      e.preventDefault(); e.stopPropagation();
      pendingFrameTarget = replace.dataset.frameId;
      fileInput.click();
      return;
    }
    const preview = e.target.closest('.btn-preview-image');
    if (preview) {
      e.preventDefault(); e.stopPropagation();
      openImagePreview(preview.dataset.frameId);
      return;
    }
    const removeImage = e.target.closest('.btn-remove-image');
    if (removeImage) {
      e.preventDefault(); e.stopPropagation();
      removeFrameImage(removeImage.dataset.frameId);
      return;
    }

    const dup = e.target.closest('.btn-duplicate-frame');
    if (dup) {
      e.preventDefault();
      e.stopPropagation();
      duplicateFrame(dup.dataset.frameId);
      return;
    }
    const del = e.target.closest('.btn-delete-frame');
    if (del) {
      e.preventDefault();
      e.stopPropagation();
      const id = del.dataset.frameId || del.closest('.frame-card')?.dataset.frameId;
      if (id) {
        const frameNum = frames.findIndex(f => f.id === id) + 1;
        removeFrameWithUndo(id);
      }
    }
  });

  // ── Onboarding ──
  document.getElementById('btn-close-onboarding').addEventListener('click', () => {
    document.getElementById('onboarding').classList.add('hidden');
    storePreference('storyboard-onboarded', '1');
  });

  // ── Global keyboard ──
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (imagePreviewModal.style.display !== 'none') { closeImagePreview(); return; }
      if (preflightModal.style.display !== 'none') { document.getElementById('preflight-cancel').click(); return; }
      const fmtModal = document.getElementById('format-modal');
      if (fmtModal && fmtModal.style.display !== 'none') { fmtModal.style.display = 'none'; return; }
      const onb = document.getElementById('onboarding');
      if (onb && !onb.classList.contains('hidden')) {
        onb.classList.add('hidden');
        storePreference('storyboard-onboarded', '1');
        return;
      }
    }
    if (hasOpenDialog()) return;
    const typing = e.target && (e.target.matches?.('input, textarea, select') || e.target.isContentEditable);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) {
      e.preventDefault();
      if (e.shiftKey) redo(); else undo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd' && !typing && selectedFrameId) {
      e.preventDefault();
      duplicateFrame(selectedFrameId);
      return;
    }
    if (!typing && selectedFrameId && (e.key === 'Backspace' || e.key === 'Delete')) {
      e.preventDefault();
      const frameNum = frames.findIndex(f => f.id === selectedFrameId) + 1;
      removeFrameWithUndo(selectedFrameId);
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      if (currentProject) flushSave().then(() => showToast(tr("Enregistré dans ce navigateur"))).catch(() => showToast(tr("Erreur de sauvegarde")));
    }
  });

  // ── beforeunload ──
  window.addEventListener('beforeunload', (e) => {
    if (isSavePending()) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
}

function showOnboardingIfNeeded() {
  if (!readPreference('storyboard-onboarded', '')) {
    document.getElementById('onboarding').classList.remove('hidden');
  }
}

function initFigmaLink() {
  const input = document.getElementById('figma-link');
  const btnOpen = document.getElementById('btn-open-figma');
  if (!input || !btnOpen) return;

  // Clone pour effacer les listeners précédents
  const newInput = input.cloneNode(true);
  input.replaceWith(newInput);
  const newBtn = btnOpen.cloneNode(true);
  btnOpen.replaceWith(newBtn);

  newInput.value = currentProject?.figmaLink || '';
  let figmaHistory = null;
  newInput.addEventListener('focus', () => { figmaHistory = { snapshot: captureEditorSnapshot(), value: newInput.value }; });

  newInput.addEventListener('input', () => {
    if (currentProject) {
      currentProject.figmaLink = newInput.value;
      scheduleSave();
    }
  });
  newInput.addEventListener('blur', () => {
    if (figmaHistory && figmaHistory.value !== newInput.value) pushHistory(tr("Modification lien Figma"), figmaHistory.snapshot);
    figmaHistory = null;
  });
  newBtn.addEventListener('click', () => {
    const url = newInput.value.trim();
    if (!url) { showToast(tr("Colle d'abord un lien Figma")); return; }
    try {
      const normalized = new URL(/^https?:\/\//i.test(url) ? url : 'https://' + url);
      if (!['https:', 'http:'].includes(normalized.protocol)) throw new Error();
      window.open(normalized.href, '_blank', 'noopener,noreferrer');
    } catch (_) { showToast(tr("Lien invalide")); }
  });
}

// ── Helpers ────────────────────────────────────────────────
function showPreflight(warnings) {
  const items=[];
  for(const [key,label] of [['missingImages',tr("Images à ajouter")],['imageErrors',tr("Images illisibles")]]){
    if(warnings[key]?.length)items.push((uiLanguage==='en'?`<div class="preflight-item"><strong>${label}</strong><span>Frames ${warnings[key].join(', ')}. Elles apparaîtront sans visuel.</span><button class="btn btn-secondary btn-sm" data-fix-frame="${warnings[key][0]}">Go to the first affected frame</button></div>`:`<div class="preflight-item"><strong>${label}</strong><span>Frames ${warnings[key].join(', ')}. Elles apparaîtront sans visuel.</span><button class="btn btn-secondary btn-sm" data-fix-frame="${warnings[key][0]}">Voir la première frame concernée</button></div>`));
  }
  for(const item of warnings.unsupportedCharacters||[])items.push(`<div class="preflight-item"><strong>${escapeHtml(item.context)}</strong><span>Caractères absents de la police PDF : ${escapeHtml(item.characters)}. Ils seront remplacés par « ? ». Corrigez-les dans vos notes si nécessaire.</span></div>`);
  preflightList.innerHTML=items.join('');preflightModal.style.display='flex';
  return new Promise(resolve=>{
    const yes=document.getElementById('preflight-confirm'),no=document.getElementById('preflight-cancel');
    const finish=value=>{preflightModal.style.display='none';yes.onclick=null;no.onclick=null;resolve(value);};
    yes.onclick=()=>finish(true);no.onclick=()=>finish(false);
    preflightList.querySelectorAll('[data-fix-frame]').forEach(button=>button.onclick=()=>{finish(false);const frame=frames[Number(button.dataset.fixFrame)-1];if(frame)requestAnimationFrame(()=>revealFrame(frame.id,true));});
  });
}


// Full view of one frame, with what the board says about it, and ← → to the
// previous or next frame that has an image.
let imagePreviewId = null;
function openImagePreview(frameId) {
  const frame = frames.find(f => f.id === frameId);
  if (!frame?.objectUrl) return;
  const changed = imagePreviewId !== frameId && imagePreviewModal.style.display !== 'none';
  imagePreviewId = frameId;
  imagePreviewImg.src = frame.objectUrl;
  if (changed && motionOK()) imagePreviewImg.animate([{ opacity:0 }, { opacity:1 }], { duration:180, easing:EASE_UI });
  const index = frames.findIndex(f => f.id === frameId);
  imagePreviewTitle.textContent = `Frame ${String(index + 1).padStart(2, '0')}`;
  document.getElementById('image-preview-meta').textContent = [frame.shot, frame.duration ? formatSeconds(frame.duration) + ' s' : '', frame.sourceFilename].filter(Boolean).join('  ·  ');
  const withImage = frames.filter(f => f.objectUrl), at = withImage.findIndex(f => f.id === frameId);
  document.getElementById('image-preview-prev').disabled = at <= 0;
  document.getElementById('image-preview-next').disabled = at >= withImage.length - 1;
  imagePreviewModal.style.display = 'flex';
  selectFrame(frameId);
}
function stepImagePreview(direction) {
  const withImage = frames.filter(f => f.objectUrl), at = withImage.findIndex(f => f.id === imagePreviewId);
  const next = withImage[at + direction];
  if (next) openImagePreview(next.id);
}

function closeImagePreview() {
  imagePreviewModal.style.display = 'none';
  if (imagePreviewId) revealFrame(imagePreviewId);
  imagePreviewId = null;
  imagePreviewImg.removeAttribute('src');
}

function revokeUrl(frameId) {
  const url = objectUrls.get(frameId);
  if (url) { URL.revokeObjectURL(url); objectUrls.delete(frameId); }
}

function revokeAllUrls() {
  for (const url of objectUrls.values()) URL.revokeObjectURL(url);
  objectUrls.clear();
}

function escapeHtml(str) {
  const s = String(str ?? '');
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}

function formatDate(ts) {
  const d = new Date(ts);
  const now = new Date();
  const diff = now - d;

  if (diff < 0) return tr("à l'instant");
  if (diff < 60000) return tr("à l'instant");
  if (diff < 3600000) {
    const m = Math.floor(diff / 60000);
    return tr("il y a {0} min",m);
  }
  if (diff < 86400000) {
    const h = Math.floor(diff / 3600000);
    return h === 1 ? tr("il y a 1 heure") : tr("il y a {0} h",h);
  }
  return d.toLocaleDateString(uiLanguage==='en'?'en-GB':'fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
}

let toastEl = null;
function showToast(message, action = null) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }
  toastEl.replaceChildren();
  const label = document.createElement('span');
  label.textContent = message;
  toastEl.appendChild(label);
  if (action) {
    const button = document.createElement('button');
    button.textContent = action.label;
    button.addEventListener('click', () => { toastEl.classList.remove('show'); action.run(); });
    toastEl.appendChild(button);
  }
  toastEl.classList.add('show');
  clearTimeout(toastEl._timer);
  toastEl._timer = setTimeout(() => toastEl.classList.remove('show'), action ? 9000 : 4000);
}


// ══════════════════════════════════════════════════════════
// WORKSPACE — screen-only navigation, presentation and tools
// PDF generation and workspace layout are separate components.
// ══════════════════════════════════════════════════════════
let workspaceMode = ['grid','list'].includes(readPreference('storyboard-view','grid')) ? readPreference('storyboard-view','grid') : 'grid';
let homeProjects = [];
let homeFrameMeta = [];
let homeRenderToken = 0;
const homeCoverUrls = new Map();
let assetImportBusy = false;
let presentationIndex = 0;

function readPreference(key, fallback) {
  try { return localStorage.getItem(key) ?? fallback; } catch (_) { return fallback; }
}
function storePreference(key, value) {
  try { localStorage.setItem(key, value); } catch (_) { /* Preferences are optional. */ }
}
function uiIcon(name) {
  const paths = PRODUCT_ICON_PATHS;
  return `<svg class="ui-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.film}</svg>`;
}

async function buildProjectList() {
 const token=++homeRenderToken;
 const [projects,metadata,folders]=await Promise.all([getAllProjects(),getAll('frames'),getAll('folders')]);
 if(token!==homeRenderToken||isEditorOpen())return;
 homeProjects=projects;homeFrameMeta=metadata;homeFolders=folders;
 if(homeFolderId&&homeFolderId!==HOME_UNFILED&&!folders.some(f=>f.id===homeFolderId))homeFolderId=null;
 filterProjects();
}

function filterProjects() { renderProductGallery(); }

function updateCardStatus(card, frame) {
  const hasAction = !!frame.description?.trim();
  const hasVoice = !!frame.voiceover?.trim();
  const status = card.querySelector('.frame-status');
  // Only says what is missing; a complete frame needs no label
  status.textContent = !frame.imageBlob ? tr("Image à ajouter") : !hasAction ? tr("Action à écrire") : '';
  card.querySelector('[data-tab="action"]').classList.toggle('has-content', hasAction);
  card.querySelector('[data-tab="vo"]').classList.toggle('has-content', hasVoice);
}

function syncWorkspace(rebuildNavigator = true) {
  if (!currentProject) return;
  const n = frames.length;
  const vertical = currentProject.frameRatio === '9/16';
  document.getElementById('frame-total').textContent = n;
  rollText(document.getElementById('navigator-count'), String(n).padStart(2, '0'));
  document.getElementById('sequence-tab-count').textContent = String(n).padStart(2, '0');
  document.getElementById('project-ratio').value = currentProject.frameRatio || DEFAULT_RATIO;
  document.getElementById('pdf-layout-note').textContent = tr("PDF A4 paysage · {0} frames par page",pdfGrid(currentProject).perPage);
  document.getElementById('board-summary').textContent = `${vertical ? '9:16 · Vertical' : '16:9 · Horizontal'}${n ? ' / ' + n + ' frame' + (n > 1 ? 's' : '') : ''}${totalRuntime() ? ' / ' + formatRuntime(totalRuntime()) : ''}`;
  document.getElementById('btn-present').disabled = n === 0;
  document.getElementById('btn-export-pdf').disabled = n === 0;
  syncGlobalNoteMode();
  syncProjectDetails();
  syncOutputSettings();
  frameList.classList.toggle('is-list', workspaceMode === 'list');
  frameList.classList.toggle('is-vertical', vertical);
  const counts = [frames.filter(f => f.imageBlob).length, frames.filter(f => f.description?.trim()).length, frames.filter(f => f.voiceover?.trim()).length];
  document.getElementById('project-progress').innerHTML = ['Images','Actions',tr("Voix off")].map((label,i) => `<div><div class="progress-row"><span>${label}</span><strong>${counts[i]} / ${n}</strong></div><div class="progress-track"><span style="width:${n ? counts[i] / n * 100 : 0}%"></span></div></div>`).join('');
  if (!rebuildNavigator) return;
  const nav = document.getElementById('navigator-list');
  const scroll = nav.scrollTop;
  const fragment = document.createDocumentFragment();
  if (!n) {
    const empty = document.createElement('p');
    empty.className = 'navigator-empty';
    empty.textContent = tr("Aucune frame");
    fragment.appendChild(empty);
  }
  const kept = new Map([...nav.querySelectorAll('.navigator-item[data-frame-id]')].map(item => [item.dataset.frameId, item]));
  frames.forEach((frame, i) => {
    const number = String(i + 1).padStart(2, '0');
    let button = kept.get(frame.id);
    if (button && button._image === (frame.objectUrl || '')) {
      const label = button.querySelector('.navigator-number');
      rollText(label, number, label._rollValue ?? label.textContent);
    } else {
      button = document.createElement('button');
      button.className = 'navigator-item';
      button.dataset.frameId = frame.id;
      button._image = frame.objectUrl || '';
      button.innerHTML = `<span class="navigator-thumb">${frame.objectUrl ? '<img alt="" decoding="async" />' : ''}</span><strong class="navigator-number">${number}</strong>`;
      if (frameDisplayUrl(frame)) button.querySelector('img').src = frameDisplayUrl(frame);
      button.addEventListener('click', () => revealFrame(frame.id));
    }
    button.setAttribute('aria-label', tr("Aller à la frame {0}",i + 1));
    button.setAttribute('aria-current', frame.id === selectedFrameId ? 'true' : 'false');
    button.classList.toggle('batch-selected', selectedFrameIds.has(frame.id));
    fragment.appendChild(button);
  });
  animateList(nav, '.navigator-item', 'frameId', () => {
    nav.replaceChildren(fragment);
    nav.scrollTop = scroll;
  });
  syncBatchSelection();
}

function syncSelection() {
  document.querySelectorAll('.navigator-item').forEach(button => button.setAttribute('aria-current', button.dataset.frameId === selectedFrameId ? 'true' : 'false'));
}

function revealFrame(id, focus = false) {
  selectFrame(id);
  const card = [...frameList.querySelectorAll('.frame-card')].find(el => el.dataset.frameId === id);
  if (!card) return;
  if (focus) card.focus({ preventScroll:true });
  card.scrollIntoView({ behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'nearest' });
  const thumb = [...document.querySelectorAll('.navigator-item')].find(el => el.dataset.frameId === id);
  thumb?.scrollIntoView({ block:'nearest' });
}

function moveFrame(id, direction) {
  const index = frames.findIndex(f => f.id === id);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= frames.length) return;
  pushHistory(tr("Déplacement de frame"));
  const [frame] = frames.splice(index, 1);
  frames.splice(target, 0, frame);
  selectedFrameId = id;
  renderFrames();
  initSortable();
  scheduleSave();
  revealFrame(id, true);
}

function setWorkspaceMode(mode) {
  const previous=workspaceMode;
  workspaceMode=['grid','list'].includes(mode)?mode:'grid';
  frameList.classList.toggle('is-list',workspaceMode==='list');
  if(previous!==workspaceMode&&motionOK()&&frameList.getClientRects().length)frameList.animate(moving({opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}),{duration:240,easing:EASE_ARRIVE});
  for(const view of ['grid','list'])document.getElementById('view-'+view).setAttribute('aria-pressed',workspaceMode===view);
  document.querySelector('.zoom-control').classList.toggle('hidden',workspaceMode==='list');document.getElementById('frame-zoom').disabled=workspaceMode==='list';
  storePreference('storyboard-view',workspaceMode);
}


function setProjectPanel(open) {
  document.getElementById('project-panel').classList.toggle('hidden', !open);
  const button = document.getElementById('btn-project-panel');
  button.setAttribute('aria-expanded', open);
  button.classList.toggle('is-active', open);
}

function setImportProgress(text) {
  document.getElementById('import-progress').textContent = text;
  document.getElementById('btn-import').disabled = !!text;
  frameList.setAttribute('aria-busy', !!text);
  document.getElementById('cancel-frame-import').classList.toggle('hidden', !text);
}

function openPresentation() {
  if (!frames.length) return;
  document.activeElement?.blur();
  presentationIndex = Math.max(0, frames.findIndex(f => f.id === selectedFrameId));
  document.getElementById('presentation-modal').style.display = 'flex';
  setPresentationPlaying(false); // also writes the button label in the current language
  renderPresentation();
}

function renderPresentation() {
  const frame = frames[presentationIndex];
  if (!frame) { closePresentation(); return; }
  document.getElementById('presentation-title').textContent = projectNameInput.value.trim() || DEFAULT_PROJECT_NAME;
  document.getElementById('presentation-position').textContent = `Frame ${String(presentationIndex + 1).padStart(2, '0')} / ${String(frames.length).padStart(2, '0')}`;
  const img = document.getElementById('presentation-image');
  img.classList.toggle('hidden', !frame.objectUrl);
  if (frame.objectUrl && img.getAttribute('src') !== frame.objectUrl) {
    img.src = frame.objectUrl; img.alt = `Frame ${presentationIndex + 1}`;
    if (motionOK()) img.animate(moving({ opacity:0, transform:'scale(.99)' }, { opacity:1, transform:'none' }), { duration:220, easing:EASE_UI });
  }
  // The next frame is decoded ahead, so advancing never waits on a large image
  const upcoming = frames[presentationIndex + 1];
  if (upcoming?.objectUrl) { const ahead = new Image(); ahead.decoding = 'async'; ahead.src = upcoming.objectUrl; }
  else img.removeAttribute('src');
  document.getElementById('presentation-empty').classList.toggle('hidden', !!frame.objectUrl);
  document.getElementById('presentation-action').textContent = frame.description || tr("Aucune action renseignée.");
  document.getElementById('presentation-voice').textContent = frame.voiceover || tr("Aucune voix off.");
  document.getElementById('presentation-prev').disabled = presentationIndex === 0;
  document.getElementById('presentation-next').disabled = presentationIndex === frames.length - 1;
  document.getElementById('presentation-shot').textContent = [frame.shot, frame.duration ? formatSeconds(frame.duration) + ' s' : ''].filter(Boolean).join(' · ');
  selectFrame(frame.id);
  renderPresentationSteps();
  syncPresentationFullscreen();
  schedulePresentationStep();
}

// Timed playback: each frame holds for its duration (3 s when none is set),
// which turns the presentation into a rough animatic.
const PRESENTATION_DEFAULT_SECONDS = 3;
let presentationPlaying = false;
let presentationTimer = null;
let presentationProgress = null;
function setPresentationPlaying(on) {
  presentationPlaying = !!on && frames.length > 1;
  const button = document.getElementById('presentation-play');
  button.setAttribute('aria-pressed', String(presentationPlaying));
  button.innerHTML = uiIcon(presentationPlaying ? 'pause' : 'play') + `<span>${presentationPlaying ? tr("Pause") : tr("Lecture")}</span>`;
  if (presentationPlaying && presentationIndex >= frames.length - 1) { presentationIndex = 0; renderPresentation(); }
  else schedulePresentationStep();
}
function schedulePresentationStep() {
  clearTimeout(presentationTimer); presentationTimer = null;
  presentationProgress?.cancel(); presentationProgress = null;
  const bar = document.getElementById('presentation-progress');
  bar.classList.toggle('hidden', !presentationPlaying);
  if (!presentationPlaying) return;
  const hold = (frames[presentationIndex]?.duration || PRESENTATION_DEFAULT_SECONDS) * 1000;
  if (motionOK()) presentationProgress = bar.animate([{ transform:'scaleX(0)' }, { transform:'scaleX(1)' }], { duration:hold, easing:'linear', fill:'forwards' });
  presentationTimer = setTimeout(() => {
    if (presentationIndex >= frames.length - 1) { setPresentationPlaying(false); return; }
    presentationIndex++;
    renderPresentation();
  }, hold);
}

// Step-sequencer strip: one key per frame (a progress track beyond 48 frames).
function renderPresentationSteps() {
  const wrap = document.getElementById('presentation-steps');
  if (!wrap) return;
  const n = frames.length;
  document.getElementById('presentation-counter').textContent = String(presentationIndex + 1).padStart(2, '0');
  document.getElementById('presentation-total').textContent = '/' + String(n).padStart(2, '0');
  wrap.classList.toggle('is-track', n > 48);
  if (n > 48) { wrap.replaceChildren(); wrap.style.setProperty('--progress', ((presentationIndex + 1) / n * 100) + '%'); return; }
  if (wrap.childElementCount !== n) {
    wrap.replaceChildren(...frames.map((_, i) => {
      const step = document.createElement('button');
      step.type = 'button';
      step.className = 'presentation-step';
      step.addEventListener('click', () => { presentationIndex = i; renderPresentation(); });
      return step;
    }));
  }
  [...wrap.children].forEach((step, i) => {
    step.classList.toggle('is-current', i === presentationIndex);
    step.classList.toggle('is-past', i < presentationIndex);
    step.classList.toggle('is-empty', !frames[i]?.imageBlob);
    step.setAttribute('aria-label', tr("Aller à la frame {0}", i + 1));
    step.setAttribute('aria-current', i === presentationIndex ? 'step' : 'false');
  });
}

function changePresentation(direction) {
  presentationIndex = Math.max(0, Math.min(frames.length - 1, presentationIndex + direction));
  renderPresentation();
}
function togglePresentationFullscreen() {
  const modal = document.getElementById('presentation-modal');
  if (document.fullscreenElement) { document.exitFullscreen?.().catch(() => {}); return; }
  const request = modal.requestFullscreen || modal.webkitRequestFullscreen;
  if (!request) { showToast(tr("Plein écran indisponible dans ce navigateur")); return; }
  Promise.resolve(request.call(modal)).catch(() => showToast(tr("Plein écran indisponible dans ce navigateur")));
}
function syncPresentationFullscreen() {
  const active = document.fullscreenElement === document.getElementById('presentation-modal');
  const button = document.getElementById('presentation-fullscreen');
  button.setAttribute('aria-pressed', String(active));
  button.textContent = active ? tr("Quitter le plein écran") : tr("Plein écran");
}
function closePresentation() {
  setPresentationPlaying(false);
  if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  document.getElementById('presentation-modal').style.display = 'none';
  document.getElementById('presentation-image').removeAttribute('src');
  if (selectedFrameId) revealFrame(selectedFrameId);
}

function visibleDialogs() {
  return [...document.querySelectorAll('.format-modal-overlay, .onboarding')].filter(el => !el.classList.contains('hidden') && el.style.display !== 'none').sort((a,b) => Number(a.id === 'confirmation-modal') - Number(b.id === 'confirmation-modal'));
}
function hasOpenDialog() { return visibleDialogs().length > 0; }

function bindDialogAccessibility() {
  let active = null;
  let returnFocus = null;
  const dialogs = document.querySelectorAll('.format-modal-overlay, .onboarding');
  dialogs.forEach(dialog => {
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    const heading = dialog.querySelector('h2,h3');
    if (heading) { heading.id ||= dialog.id + '-heading'; dialog.setAttribute('aria-labelledby', heading.id); }
    dialog.tabIndex = -1;
  });
  const sync = () => {
    const next = visibleDialogs().at(-1) || null;
    document.getElementById('app').inert = !!next;
    dialogs.forEach(dialog => { dialog.inert = !!next && dialog !== next; });
    if (next === active) return;
    if (next) {
      if (!active) returnFocus = document.activeElement;
      active = next;
      const first = next.id === 'format-modal' ? document.getElementById('new-project-name') : next.querySelector('button:not([disabled]),input');
      (first || next).focus({ preventScroll:true });
    } else {
      active = null;
      if (returnFocus?.isConnected && !returnFocus.closest('.format-modal-overlay,.onboarding')) returnFocus.focus({ preventScroll:true });
      returnFocus = null;
    }
  };
  const observer = new MutationObserver(sync);
  dialogs.forEach(dialog => observer.observe(dialog, { attributes:true, attributeFilter:['style','class'] }));
  sync();
  document.addEventListener('keydown', e => {
    const dialog = visibleDialogs().at(-1);
    if (!dialog) return;
    if (e.key === 'Escape') {
      e.preventDefault(); e.stopImmediatePropagation();
      const closers = { 'home-folder-modal':'home-folder-cancel','home-move-modal':'home-move-cancel','home-cover-modal':'home-cover-cancel', 'sketch-modal':'sketch-close', 'pdf-import-modal':'pdf-import-cancel','batch-move-modal':'batch-move-cancel','help-modal':'help-close','confirmation-modal':'confirmation-cancel','pdf-preview-modal':'pdf-preview-close', 'format-modal':'format-modal-cancel','preflight-modal':'preflight-cancel','image-preview-modal':'image-preview-close','onboarding':'btn-close-onboarding','presentation-modal':'presentation-close','shortcuts-modal':'shortcuts-close' };
      document.getElementById(closers[dialog.id])?.click();
      return;
    }
    if (dialog.id === 'image-preview-modal' && ['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault(); e.stopImmediatePropagation(); stepImagePreview(e.key === 'ArrowLeft' ? -1 : 1); return;
    }
    if (dialog.id === 'presentation-modal' && ['ArrowLeft','ArrowRight','Home','End','PageUp','PageDown'].includes(e.key)) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (e.key === 'Home' || e.key === 'End') { presentationIndex = e.key === 'Home' ? 0 : frames.length - 1; renderPresentation(); }
      else changePresentation(['ArrowLeft','PageUp'].includes(e.key) ? -1 : 1);
      return;
    }
    if (dialog.id === 'presentation-modal' && e.key === ' ' && !e.target.closest?.('button')) {
      e.preventDefault(); e.stopImmediatePropagation(); setPresentationPlaying(!presentationPlaying); return;
    }
    if (dialog.id === 'presentation-modal' && e.key.toLowerCase() === 'f' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault(); e.stopImmediatePropagation(); togglePresentationFullscreen(); return;
    }
    if (e.key !== 'Tab') return;
    const focusable = [...dialog.querySelectorAll('button:not([disabled]),input:not([disabled]),select,textarea,[tabindex="0"]')].filter(el => el.getClientRects().length);
    const first = focusable[0], last = focusable.at(-1);
    if (!first) { e.preventDefault(); dialog.focus(); return; }
    if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }, true);
}

// Screen-only Sequence drawer. Preferences never enter the project or PDF data.
const SEQUENCE_DEFAULT_WIDTH = 168;
const SEQUENCE_MIN_WIDTH = 152;
const SEQUENCE_MAX_WIDTH = 240;
let sequenceWidth = Number(readPreference('storyboard-sequence-width', String(SEQUENCE_DEFAULT_WIDTH)));
if (!Number.isFinite(sequenceWidth) || sequenceWidth <= 0) sequenceWidth = SEQUENCE_DEFAULT_WIDTH;
sequenceWidth = Math.min(SEQUENCE_MAX_WIDTH, Math.max(SEQUENCE_MIN_WIDTH, Math.round(sequenceWidth)));
let sequenceCollapsed = readPreference('storyboard-sequence-collapsed', matchMedia('(max-width:720px)').matches ? 'true' : 'false') === 'true';
let sequenceDrag = null;

function sequenceWidthLimit() {
  const workspace = document.querySelector('.editor-workspace');
  const width = workspace.clientWidth || window.innerWidth || 1024;
  return Math.max(SEQUENCE_MIN_WIDTH, Math.min(SEQUENCE_MAX_WIDTH, Math.floor(width <= 720 ? width - 48 : width * .42)));
}

function syncSequenceLabels() {
  const collapse = document.getElementById('sequence-collapse');
  const expand = document.getElementById('sequence-expand');
  const resizer = document.getElementById('sequence-resizer');
  if (!collapse) return;
  for (const [button, label] of [[collapse, 'Réduire la séquence'], [expand, 'Afficher la séquence']]) {
    button.setAttribute('aria-label', tr(label));
    button.title = tr(label);
    button.setAttribute('aria-expanded', String(!sequenceCollapsed));
  }
  resizer.setAttribute('aria-label', tr('Largeur de la séquence'));
  resizer.title = tr('Glisser pour redimensionner · Flèches gauche/droite · Double-clic pour réinitialiser');
  const width = Number(resizer.getAttribute('aria-valuenow')) || SEQUENCE_DEFAULT_WIDTH;
  resizer.setAttribute('aria-valuetext', tr('{0} pixels', width));
}

function applySequenceLayout() {
  const dock = document.getElementById('sequence-dock');
  const nav = document.getElementById('frame-navigator');
  const resizer = document.getElementById('sequence-resizer');
  const width = Math.min(sequenceWidth, sequenceWidthLimit());
  dock.style.setProperty('--sequence-width', width + 'px');
  dock.classList.toggle('is-collapsed', sequenceCollapsed);
  nav.hidden = sequenceCollapsed;
  resizer.hidden = sequenceCollapsed;
  document.getElementById('sequence-expand').hidden = !sequenceCollapsed;
  resizer.setAttribute('aria-valuemin', String(SEQUENCE_MIN_WIDTH));
  resizer.setAttribute('aria-valuemax', String(sequenceWidthLimit()));
  resizer.setAttribute('aria-valuenow', String(width));
  syncSequenceLabels();
}

function setSequenceCollapsed(collapsed, focus = false) {
  if (sequenceDrag) finishSequenceResize(true);
  sequenceCollapsed = !!collapsed;
  storePreference('storyboard-sequence-collapsed', String(sequenceCollapsed));
  applySequenceLayout();
  if (focus) document.getElementById(sequenceCollapsed ? 'sequence-expand' : 'sequence-collapse').focus({preventScroll:true});
}

function setSequenceWidth(width, persist = false) {
  if (!Number.isFinite(width)) return;
  sequenceWidth = Math.min(sequenceWidthLimit(), Math.max(SEQUENCE_MIN_WIDTH, Math.round(width)));
  applySequenceLayout();
  if (persist) storePreference('storyboard-sequence-width', String(sequenceWidth));
}

function finishSequenceResize(cancelled) {
  if (!sequenceDrag) return;
  const drag = sequenceDrag;
  sequenceDrag = null;
  if (cancelled) sequenceWidth = drag.preferredWidth;
  else storePreference('storyboard-sequence-width', String(sequenceWidth));
  document.documentElement.classList.remove('sequence-resizing');
  const handle = document.getElementById('sequence-resizer');
  if (handle.hasPointerCapture?.(drag.pointerId)) handle.releasePointerCapture(drag.pointerId);
  applySequenceLayout();
}

function initSequencePanel() {
  const handle = document.getElementById('sequence-resizer');
  document.getElementById('sequence-collapse').addEventListener('click', () => setSequenceCollapsed(true, true));
  document.getElementById('sequence-expand').addEventListener('click', () => setSequenceCollapsed(false, true));
  handle.addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.isPrimary === false || sequenceCollapsed || sequenceDrag) return;
    event.preventDefault();
    handle.focus({preventScroll:true});
    sequenceDrag = {pointerId:event.pointerId, x:event.clientX, width:Number(handle.getAttribute('aria-valuenow')), preferredWidth:sequenceWidth};
    document.documentElement.classList.add('sequence-resizing');
    try { handle.setPointerCapture(event.pointerId); } catch (_) { /* Window listeners also cover uncaptured pointers. */ }
  });
  window.addEventListener('pointermove', event => {
    if (!sequenceDrag || event.pointerId !== sequenceDrag.pointerId) return;
    setSequenceWidth(sequenceDrag.width + event.clientX - sequenceDrag.x);
  });
  window.addEventListener('pointerup', event => {
    if (sequenceDrag && event.pointerId === sequenceDrag.pointerId) finishSequenceResize(false);
  });
  window.addEventListener('pointercancel', event => {
    if (sequenceDrag && event.pointerId === sequenceDrag.pointerId) finishSequenceResize(true);
  });
  handle.addEventListener('lostpointercapture', () => finishSequenceResize(true));
  window.addEventListener('blur', () => finishSequenceResize(true));
  handle.addEventListener('dblclick', () => setSequenceWidth(SEQUENCE_DEFAULT_WIDTH, true));
  handle.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sequenceDrag) {
      event.preventDefault(); event.stopPropagation(); finishSequenceResize(true); return;
    }
    const current = Number(handle.getAttribute('aria-valuenow'));
    const step = event.shiftKey ? 64 : 16;
    const next = {ArrowLeft:current-step, ArrowRight:current+step, Home:SEQUENCE_MIN_WIDTH, End:sequenceWidthLimit()}[event.key];
    if (next === undefined || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault(); event.stopPropagation();
    if (sequenceDrag) finishSequenceResize(true);
    setSequenceWidth(next, true);
  });
  window.addEventListener('resize', applySequenceLayout);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(applySequenceLayout).observe(document.querySelector('.editor-workspace'));
  applySequenceLayout();
}


function bindWorkspaceEvents() {
  initSequencePanel();
  document.getElementById('project-search').addEventListener('input', filterProjects);
  document.getElementById('project-sort').addEventListener('change', filterProjects);
  document.getElementById('clear-project-search').addEventListener('click', () => { document.getElementById('project-search').value = ''; filterProjects(); });
  document.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', () => {
    if (button.dataset.action === 'new-project') document.getElementById('btn-new-project').click();
    if (button.dataset.action === 'add-frame') addFrame();
    if (button.dataset.action === 'import-frames') document.getElementById('btn-import').click();
  }));
  document.getElementById('view-grid').addEventListener('click', () => setWorkspaceMode('grid'));
  document.getElementById('view-list').addEventListener('click', () => setWorkspaceMode('list'));
  setWorkspaceMode(workspaceMode);
  const zoom = document.getElementById('frame-zoom');
  zoom.value = Math.min(520, Math.max(260, Number(readPreference('storyboard-zoom', '350')) || 350));
  const applyZoom = () => { document.documentElement.style.setProperty('--card-min', zoom.value + 'px'); storePreference('storyboard-zoom', zoom.value); };
  zoom.addEventListener('input', applyZoom);
  applyZoom();
  document.getElementById('btn-project-panel').addEventListener('click', e => setProjectPanel(e.currentTarget.getAttribute('aria-expanded') !== 'true'));
  document.getElementById('close-project-panel').addEventListener('click', () => { setProjectPanel(false); document.getElementById('btn-project-panel').focus(); });
  setProjectPanel(false);
  document.getElementById('project-ratio').addEventListener('change', e => {
    if (!currentProject) return;
    pushHistory(tr("Modification du format"));
    currentProject.frameRatio = e.target.value;
    applyFrameRatio(currentProject.frameRatio);
    renderFrames(); initSortable(); scheduleSave();
  });
  document.getElementById('btn-present').addEventListener('click', openPresentation);
  document.getElementById('presentation-close').addEventListener('click', closePresentation);
  document.getElementById('presentation-play').addEventListener('click', () => setPresentationPlaying(!presentationPlaying));
  document.getElementById('presentation-prev').addEventListener('click', () => changePresentation(-1));
  document.getElementById('presentation-next').addEventListener('click', () => changePresentation(1));
  document.getElementById('presentation-fullscreen').addEventListener('click', togglePresentationFullscreen);
  document.getElementById('presentation-image').addEventListener('click', () => changePresentation(1));
  document.addEventListener('fullscreenchange', syncPresentationFullscreen);
  document.getElementById('btn-shortcuts').addEventListener('click', () => { document.getElementById('shortcuts-modal').style.display = 'flex'; });
  document.getElementById('shortcuts-close').addEventListener('click', () => { document.getElementById('shortcuts-modal').style.display = 'none'; });
  document.getElementById('shortcuts-modal').addEventListener('click', e => { if (e.target.id === 'shortcuts-modal') document.getElementById('shortcuts-close').click(); });
  saveIndicator.addEventListener('keydown', e => { if (['Enter',' '].includes(e.key)) { e.preventDefault(); saveIndicator.click(); } });
  document.addEventListener('keydown', e => {
    if (!isEditorOpen() || hasOpenDialog() || e.defaultPrevented || e.isComposing) return;
    if (e.target.matches?.('input,textarea,select') || e.target.isContentEditable || e.ctrlKey || e.metaKey) return;
    const key = e.key.toLowerCase();
    if (key === 'n' && !e.altKey) { e.preventDefault(); addFrame(); return; }
    if (key === '?') { e.preventDefault(); document.getElementById('btn-shortcuts').click(); return; }
    if (key === ' ' && !e.target.closest('button,[role="button"]')) { e.preventDefault(); openPresentation(); return; }
    if (['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault();
      const direction = e.key === 'ArrowLeft' ? -1 : 1;
      if (e.altKey && selectedFrameId) { moveFrame(selectedFrameId, direction); return; }
      const i = frames.findIndex(f => f.id === selectedFrameId);
      const frame = frames[Math.max(0, Math.min(frames.length - 1, i < 0 ? 0 : i + direction))];
      if (frame) revealFrame(frame.id, true);
    }
  });
  frameList.addEventListener('focusin', e => { const card = e.target.closest('.frame-card'); if (card) selectFrame(card.dataset.frameId); });
  // Attempt a queued save when the user switches tabs, before the browser suspends it.
  document.addEventListener('visibilitychange', () => { if (document.hidden && isSavePending()) flushSave().catch(() => {}); });
  bindDialogAccessibility();
}

// ── Product edition: local project lifecycle, recovery and document preview ──
// One icon set for the whole studio: 20px grid, one stroke, filled dots as accents.
const PRODUCT_ICON_PATHS = {
  plus:'<path d="M10 4.5v11M4.5 10h11"/>',
  close:'<path d="m5.5 5.5 9 9m0-9-9 9"/>',
  arrow:'<path d="m8 5 5 5-5 5"/>',
  left:'<path d="m12 5-5 5 5 5"/>',
  grid:'<path d="M3.5 3.5h5v5h-5zM11.5 3.5h5v5h-5zM3.5 11.5h5v5h-5zM11.5 11.5h5v5h-5z"/>',
  archive:'<path d="M3 4h14v3.5H3zM4.5 7.5V16h11V7.5"/><circle cx="10" cy="11" r="1" fill="currentColor" stroke="none"/>',
  trash:'<path d="M3.5 5.5h13M7.5 5.5v-2h5v2M5.25 5.5l.9 11h7.7l.9-11"/>',
  restore:'<path d="M4.6 12.2A5.75 5.75 0 1 0 5.9 6M4.5 3.5V7H8"/>',
  help:'<circle cx="10" cy="10" r="7"/><path d="M8 8.1a2 2 0 1 1 2.9 1.8c-.6.3-.9.7-.9 1.3v.3"/><circle cx="10" cy="13.9" r=".85" fill="currentColor" stroke="none"/>',
  theme:'<circle cx="10" cy="10" r="6.5"/><path d="M10 3.5a6.5 6.5 0 0 1 0 13Z" fill="currentColor" stroke="none"/>',
  download:'<path d="M10 3.5v9M6.5 9 10 12.5 13.5 9M3.5 13.5v3h13v-3"/>',
  upload:'<path d="M10 12.5v-9M6.5 7 10 3.5 13.5 7M3.5 13.5v3h13v-3"/>',
  eye:'<path d="M2.5 10S5 5 10 5s7.5 5 7.5 5-2.5 5-7.5 5-7.5-5-7.5-5Z"/><circle cx="10" cy="10" r="1.6" fill="currentColor" stroke="none"/>',
  replace:'<path d="M15.6 8.2A6 6 0 0 0 5 6.3M4.5 3v3.5H8M4.4 11.8A6 6 0 0 0 15 13.7M15.5 17v-3.5H12"/>',
  expand:'<path d="M4 8V4h4M12 4h4v4M16 12v4h-4M8 16H4v-4"/>',
  copy:'<path d="M7 7h9.5v9.5H7z"/><path d="M13 7V3.5H3.5V13H7"/>',
  film:'<path d="M3 4.5h14v11H3zM3 8h14M3 12h14"/>',
  image:'<path d="M3 4.5h14v11H3z"/><path d="m3 13 4-3.5 3 2.5 2.5-2 4.5 3.5"/><circle cx="12.75" cy="7.75" r="1.1" fill="currentColor" stroke="none"/>',
  folder:'<path d="M3 5h5l1.5 2H17v9H3z"/>',
  more:'<circle cx="5" cy="10" r="1.15" fill="currentColor" stroke="none"/><circle cx="10" cy="10" r="1.15" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.15" fill="currentColor" stroke="none"/>',
  move:'<path d="M3 5h5l1.5 2H17v9H3z"/><path d="M7.5 11.5h5M10.5 9.5l2 2-2 2"/>',
  rename:'<path d="m12.5 4 3.5 3.5L7.5 16H4v-3.5zM10.5 6l3.5 3.5"/>',
  pen:'<path d="m12.5 4 3.5 3.5L7.5 16H4v-3.5zM10.5 6l3.5 3.5"/>',
  eraser:'<path d="m3.75 11.5 7.5-7.5 4.75 4.75-6.75 6.75H7.75zM7.5 8l4.5 4.5M9.5 16.5h7"/>',
  line:'<path d="m5 15 10-10"/><circle cx="4.5" cy="15.5" r="1.25" fill="currentColor" stroke="none"/><circle cx="15.5" cy="4.5" r="1.25" fill="currentColor" stroke="none"/>',
  arrowline:'<path d="m4.5 15.5 11-11M8.5 4.5h7v7"/>',
  rect:'<path d="M3.5 5.5h13v9h-13z"/>',
  ellipse:'<ellipse cx="10" cy="10" rx="6.75" ry="4.75"/>',
  undo:'<path d="M7 5 4 8l3 3"/><path d="M4 8h7.5a4.25 4.25 0 0 1 0 8.5H9"/>',
  redo:'<path d="m13 5 3 3-3 3"/><path d="M16 8H8.5a4.25 4.25 0 0 0 0 8.5H11"/>',
  play:'<path d="M6.5 4.5v11l9-5.5z"/>',
  pause:'<path d="M7 4.5v11M13 4.5v11"/>',
  panel:'<path d="M3 4.5h14v11H3zM12 4.5v11"/><circle cx="14.5" cy="7.5" r=".8" fill="currentColor" stroke="none"/>',
  search:'<circle cx="8.75" cy="8.75" r="5.25"/><path d="m12.5 12.5 4 4"/>',
  external:'<path d="M8.5 4.5h-4v11h11v-4M11.5 4h4.5v4.5M16 4l-7 7"/>',
  device:'<path d="M3 4.5h14v9H3zM7 16.5h6M10 13.5v3"/>'
};
function projectStatusLabel(status){return {draft:tr("En préparation"),review:tr("À présenter"),approved:tr("Validé")}[status] || tr("En préparation");}
let projectFilter = 'active';
let confirmationResolver = null;
let pdfPreviewState = { token:0, document:null, render:null, task:null, result:null, page:1, rendering:false };

function applyTheme(theme) {
  const value = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = value;
  storePreference('storyboard-theme', value);
  document.querySelectorAll('.theme-label').forEach(el => { el.textContent = value === 'dark' ? tr("Apparence claire") : tr("Apparence sombre"); });
  document.querySelectorAll('[data-toggle-theme]').forEach(el => el.setAttribute('aria-label', value === 'dark' ? tr("Activer l’apparence claire") : tr("Activer l’apparence sombre")));
}

function projectGroup(project) { return project.trashedAt ? 'trash' : project.archivedAt ? 'archived' : 'active'; }

async function patchProjectMetadata(id, changes) {
  const db = await openDB();
  let saved;
  await new Promise((resolve,reject) => {
    const transaction = db.transaction('projects','readwrite');
    const store = transaction.objectStore('projects');
    const request = store.get(id);
    request.onsuccess = () => {
      if (!request.result) { transaction.abort(); return; }
      saved = { ...request.result, updatedAt:Date.now(), ...(typeof changes === 'function' ? changes(request.result) : changes), storeRevision:(request.result.storeRevision || 0) + 1 };
      store.put(saved);
    };
    request.onerror = () => reject(request.error);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error || new Error(tr("Ce projet n’existe plus")));
  });
  return saved;
}

function setProjectFilter(filter) {
 closeHomeMenu();homeFolderId=null;
 projectFilter=['active','archived','trash'].includes(filter)?filter:'active';
 document.getElementById('project-search').value='';renderProductGallery();
}

let homeIntroPlayed=false;
const homeCoversShown=new Set();
function renderProductGallery() {
 const enterFirst=!homeIntroPlayed;homeIntroPlayed=true;
 animateList(projectList,'.project-card','projectId',renderProductGalleryNow,{stagger:36,enterFirst});
}
function renderProductGalleryNow() {
 closeHomeMenu();const token=++homeRenderToken;
 projectList.replaceChildren();
 renderHomeFolders();
 const query=homeSearchText(document.getElementById('project-search').value.trim());
 const sort=document.getElementById('project-sort').value;
 const folder=homeFolders.find(f=>f.id===homeFolderId);
 // A folder counts everything below it. Its page lists its own projects, next to its folders; a search looks all the way down.
 const below=folder?homeFolderSubtree(folder.id):null;
 const group=homeProjects.filter(p=>projectGroup(p)===projectFilter&&(!homeFolderId||(below?below.has(p.folderId):!homeFolderFor(p))));
 const projects=group.filter(p=>(!below||query||p.folderId===folder.id)&&homeSearchText(`${p.name||''} ${p.client||''} ${homeFolderLabel(homeFolderFor(p))}`).includes(query));
 const subfolders=renderHomeSubfolders(query);renderHomeFolderPath();
 if(sort==='name')projects.sort((a,b)=>(a.name||'').localeCompare(b.name||'',uiLanguage,{numeric:true}));
 if(sort==='created')projects.sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
 if(sort==='client')projects.sort((a,b)=>(a.client||'').localeCompare(b.client||'',uiLanguage)||(a.name||'').localeCompare(b.name||'',uiLanguage));
 const caption=folder?.name||(homeFolderId===HOME_UNFILED?tr('Sans dossier'):{active:tr('Projets'),archived:tr('Archivés'),trash:tr('Corbeille')}[projectFilter]);
 document.getElementById('home-section-label').textContent=caption;settleText(document.getElementById('home-heading'),caption);
 document.getElementById('project-total-label').textContent=tr('projets');rollText(document.getElementById('project-total'),String(group.length).padStart(2,'0'));
 document.getElementById('home-result-count').textContent=tr('{0} projet{1}',projects.length,projects.length!==1?'s':'');
 document.getElementById('home-folder-options').classList.toggle('hidden',!folder);
 document.querySelectorAll('[data-project-filter]').forEach(button=>{
  const filter=button.dataset.projectFilter;button.setAttribute('aria-current',String(filter===projectFilter&&!homeFolderId));
  button.title={active:tr('Tous les projets'),archived:tr('Archivés'),trash:tr('Corbeille')}[filter];button.setAttribute('aria-label',button.title);
  rollText(document.getElementById('count-'+filter),homeProjects.filter(p=>projectGroup(p)===filter).length);
 });
 emptyProjects.classList.toggle('hidden',group.length!==0||subfolders>0);document.getElementById('no-project-results').classList.toggle('hidden',projects.length>0||group.length===0||!query);
 const emptyText=homeFolderId?[tr('Ce dossier est vide'),tr('Créez un projet ou un sous-dossier ici, ou déplacez-y un projet existant.')]:{
  active:[tr('Aucun projet'),tr('Créez un projet ou importez un fichier .storyboard.json.')],archived:[tr('Aucun projet archivé'),tr('Vous pouvez restaurer un projet à tout moment.')],trash:[tr('Corbeille vide'),tr('Aucune suppression automatique.')]
 }[projectFilter];
 document.getElementById('empty-project-title').textContent=emptyText[0];document.getElementById('empty-project-text').textContent=emptyText[1];
 emptyProjects.querySelector('button').classList.toggle('hidden',projectFilter!=='active');
 const grouped=new Map();for(const f of homeFrameMeta){if(!grouped.has(f.projectId))grouped.set(f.projectId,[]);grouped.get(f.projectId).push(f);}
 for(const project of projects){
  const framesMeta=(grouped.get(project.id)||[]).sort((a,b)=>a.order-b.order);
  const card=document.createElement('article');card.className='project-card has-no-preview';card.dataset.projectId=project.id;
  const status=['draft','review','approved'].includes(project.status)?project.status:'draft';const title=project.name||DEFAULT_PROJECT_NAME;
  card.innerHTML=`<button class="project-open" type="button"><div class="project-thumb"><div class="project-thumb-pattern"></div><span class="project-status ${status}"></span></div><div class="project-card-info"><h3></h3><p></p></div></button><div class="project-cover-overlay"></div><div class="project-bottom"><span></span><div class="project-card-actions"></div></div>`;
  card.querySelector('.project-status').textContent=projectStatusLabel(status);card.querySelector('h3').textContent=title;card.querySelector('h3').title=title;
  card.querySelector('.project-card-info p').textContent=[project.client||'',project.revision||'',`${framesMeta.length} frame${(uiLanguage==='fr'?framesMeta.length>1:framesMeta.length!==1)?'s':''}`].filter(Boolean).join(' · ');
  const projectFolder=homeFolderFor(project),folderLabel=homeFolderLabel(projectFolder);
  // Long paths keep their end, which says the most
  const shortLabel=homeFolderPath(projectFolder).length>2?'… / '+homeFolderPath(projectFolder).slice(-2).map(f=>f.name).join(' / '):folderLabel;
  card.querySelector('.project-bottom>span').textContent=(projectFolder&&projectFolder.id!==homeFolderId&&shortLabel)||formatDate(project.updatedAt);card.querySelector('.project-bottom>span').title=folderLabel||tr('Dernière modification');
  const open=card.querySelector('.project-open');open.setAttribute('aria-label',(projectFilter==='trash'?tr('Restaurer '):tr('Ouvrir '))+title);
  open.addEventListener('click',()=>{if(projectFilter==='trash')runProjectAction('restore',project).catch(error=>showToast(error.message));else openProject(project.id).catch(error=>showToast(tr('Ouverture impossible : ')+error.message));});
  open.draggable=projectFilter==='active';open.addEventListener('dragstart',e=>{if(!e.dataTransfer)return;e.dataTransfer.setData(HOME_DRAG_TYPE,project.id);e.dataTransfer.effectAllowed='move';card.classList.add('is-dragging');});open.addEventListener('dragend',()=>{card.classList.remove('is-dragging');document.querySelectorAll('.is-drop-target').forEach(el=>el.classList.remove('is-drop-target'));});
  const options=document.createElement('button');options.type='button';options.className='btn btn-ghost btn-icon project-options';options.innerHTML=homeIcon('more');options.title=tr('Actions du projet');options.setAttribute('aria-label',tr('Actions du projet {0}',title));options.setAttribute('aria-haspopup','menu');options.addEventListener('click',()=>openHomeMenu('project',project.id,options));card.querySelector('.project-card-actions').appendChild(options);
  if(projectFilter!=='trash'){
   const rename=document.createElement('button');rename.type='button';rename.className='btn btn-ghost btn-icon project-options project-rename';rename.innerHTML=homeIcon('rename');rename.title=tr('Renommer (F2)');rename.setAttribute('aria-label',tr('Renommer {0}',title));rename.addEventListener('click',()=>startProjectRename(project.id));options.before(rename);
   card.addEventListener('keydown',e=>{if(e.key==='F2'&&!e.target.closest('input')){e.preventDefault();startProjectRename(project.id);}});
  }
  let coverButton=null;
  const updateShortcut=empty=>{card.classList.toggle('has-no-preview',empty);if(coverButton)coverButton.innerHTML=homeIcon('image')+(empty?`<span>${tr('Ajouter une couverture')}</span>`:'');};
  if(projectFilter!=='trash'){
   coverButton=document.createElement('button');coverButton.type='button';coverButton.className='btn project-cover-shortcut';coverButton.title=project.thumbnailBlob?tr('Modifier la couverture'):tr('Ajouter une couverture');coverButton.setAttribute('aria-label',`${coverButton.title} · ${title}`);coverButton.addEventListener('click',()=>openHomeCover(project.id).catch(error=>showToast(error.message)));card.querySelector('.project-cover-overlay').appendChild(coverButton);updateShortcut(true);
  }
  projectList.appendChild(card);
  // A cover already shown keeps its URL, so a re-render paints it at once instead of reloading it
  const coverKey=`${project.updatedAt||''}|${project.thumbnailBlob?.size||''}|${project.coverBlob?.size||''}|${framesMeta[0]?.id||''}`;
  const cached=homeCoverUrls.get(project.id);
  const preview=cached?.key===coverKey?Promise.resolve(cached.url):(project.thumbnailBlob?Promise.resolve(project.thumbnailBlob):project.coverBlob?Promise.resolve(project.coverBlob):framesMeta[0]?homeFrameCoverBlob(framesMeta[0].id):Promise.resolve(null)).then(blob=>{
   if(!blob)return null;if(cached)URL.revokeObjectURL(cached.url);
   const url=URL.createObjectURL(blob);homeCoverUrls.set(project.id,{key:coverKey,url});return url;
  });
  preview.then(url=>{
   if(!url||token!==homeRenderToken||!card.isConnected||isEditorOpen())return;
   const image=document.createElement('img');image.alt='';image.decoding='async';
   const pos=project.thumbnailBlob?normalizeHomePosition(project.thumbnailPosition):{x:50,y:50};image.style.objectPosition=`${pos.x}% ${pos.y}%`;
   image.onload=()=>{if(!card.isConnected)return;updateShortcut(false);if(!homeCoversShown.has(project.id)){homeCoversShown.add(project.id);if(motionOK())image.animate([{opacity:0},{opacity:1}],{duration:260,easing:EASE_UI});}};image.onerror=()=>{image.remove();updateShortcut(true);};image.src=url;card.querySelector('.project-thumb-pattern').replaceChildren(image);
  }).catch(()=>{});
 }
}

// The title turns into a field where it stands. Enter or a click elsewhere saves, Escape gives up.
function startProjectRename(id) {
 const card=projectList.querySelector(`.project-card[data-project-id="${CSS.escape(id)}"]`),project=homeProjects.find(p=>p.id===id);
 if(!card||!project||card.querySelector('.project-rename-field'))return;
 const heading=card.querySelector('h3'),box=card.getBoundingClientRect(),at=heading.getBoundingClientRect();
 const input=document.createElement('input');input.type='text';input.className='project-rename-field';input.maxLength=200;input.autocomplete='off';input.spellcheck=false;
 input.setAttribute('aria-label',tr('Nom du projet'));input.value=project.name||DEFAULT_PROJECT_NAME;
 input.style.top=`${at.top+at.height/2-box.top}px`;card.appendChild(input);card.classList.add('is-renaming');
 let finished=false;
 const finish=async(save,refocus)=>{
  if(finished)return;finished=true;
  const name=input.value.trim(),changed=save&&name&&name!==project.name;
  if(changed)heading.textContent=name;
  input.remove();card.classList.remove('is-renaming');
  if(changed){try{await renameProject(id,name);await refreshHomeLibrary();}catch(error){heading.textContent=project.name;showToast(error.message);}}
  if(refocus)projectList.querySelector(`.project-card[data-project-id="${CSS.escape(id)}"] .project-open`)?.focus({preventScroll:true});
 };
 input.addEventListener('keydown',e=>{e.stopPropagation();if(e.isComposing)return;if(e.key==='Enter'){e.preventDefault();finish(true,true);}else if(e.key==='Escape'){e.preventDefault();finish(false,true);}});
 input.addEventListener('blur',()=>finish(true,false));
 input.focus({preventScroll:true});input.select();
}
// A new name is part of the content (an exported copy is out of date) but keeps the
// project's date, so the card stays in place while several are renamed in a row.
function renameProject(id,name) {
 return patchProjectMetadata(id,project=>({name,contentRevision:(project.contentRevision||0)+1,updatedAt:project.updatedAt}));
}

async function runProjectAction(action, project) {
  if (action === 'copy') {
    const originals = await getFrames(project.id);
    const created = await createProject(`${project.name || DEFAULT_PROJECT_NAME} · ${tr("copie")}`,project.frameRatio || DEFAULT_RATIO);
    const copy = {...project,id:created.id,name:created.name,createdAt:created.createdAt,updatedAt:created.updatedAt,storeRevision:0,contentRevision:0,archivedAt:null,trashedAt:null,isDemo:false,status:'draft'};
    try { await saveProject(copy, originals.map(f=>({...f,id:createLocalId(),stableRef:createLocalId(),imageBlob:f.image?.blob || null,imageMimeType:f.image?.mimeType || null,imageDirty:!!f.image?.blob}))); }
    catch(err) { await deleteProject(copy.id).catch(()=>{});throw err; }
    projectFilter='active';await buildProjectList();showToast(tr("Une copie indépendante du projet a été créée"));return;
  }
  if (action === 'delete') {
    const confirmed = await askStudio({title:tr("Supprimer définitivement ce projet ?"),message:tr("« {0} » et toutes ses images seront supprimés de ce navigateur. Cette action ne pourra pas être annulée.",project.name || DEFAULT_PROJECT_NAME),confirm:tr("Supprimer définitivement"),danger:true});
    if (!confirmed) return;
    await deleteProject(project.id);await buildProjectList();showToast(tr("Projet supprimé définitivement"));return;
  }
  const changes = {archive:{archivedAt:Date.now()},unarchive:{archivedAt:null},trash:{trashedAt:Date.now()},restore:{trashedAt:null}}[action];
  await patchProjectMetadata(project.id,changes);await buildProjectList();
  if (action === 'trash') showToast(tr("Projet placé dans la corbeille"),{label:tr("Annuler"),run:()=>runProjectAction('restore',project).catch(err=>showToast(err.message))});
  else showToast({archive:tr("Projet archivé"),unarchive:tr("Projet remis en production"),restore:project.archivedAt ? tr("Projet restauré dans les archives") : tr("Projet restauré")}[action]);
}

function askStudio({title,message,confirm='Confirmer',cancel=(uiLanguage==='en'?'Cancel':'Annuler'),alternate=null,danger=false}) {
  if (confirmationResolver) return Promise.resolve(false);
  document.getElementById('confirmation-title').textContent=title;
  document.getElementById('confirmation-message').textContent=message;
  const yes=document.getElementById('confirmation-confirm');yes.textContent=confirm;yes.className='btn '+(danger?'btn-danger':'btn-primary');
  document.getElementById('confirmation-cancel').textContent=cancel;
  const other=document.getElementById('confirmation-alternate');other.textContent=alternate || '';other.classList.toggle('hidden',!alternate);
  document.getElementById('confirmation-modal').style.display='flex';
  return new Promise(resolve=>{confirmationResolver=resolve;});
}
function finishStudioChoice(value) {
  document.getElementById('confirmation-modal').style.display='none';
  const resolve=confirmationResolver;confirmationResolver=null;resolve?.(value);
}

function removeFrameWithUndo(id) {
  const index=frames.findIndex(f=>f.id===id);if(index<0)return;
  const frame=cloneFrameState(frames[index]);const origin=currentProject;
  deleteFrame(id);
  showToast(tr("Frame supprimée"),{label:tr("Annuler"),run:()=>{
    if(currentProject!==origin || frames.some(f=>f.id===id)){showToast(tr("Utilisez Annuler dans le projet d’origine"));return;}
    pushHistory(tr("Restauration de frame"));
    const restored={...frame,objectUrl:frame.imageBlob?blobToObjectUrl(frame.imageBlob):null,imageDirty:!!frame.imageBlob};
    if(restored.objectUrl)objectUrls.set(restored.id,restored.objectUrl);
    frames.splice(Math.min(index,frames.length),0,restored);selectedFrameId=restored.id;
    renderFrames();initSortable();scheduleSave();showToast(tr("Frame restaurée"));
  }});
}

function syncProjectDetails() {
  if(!currentProject)return;
  for(const [id,key,fallback] of [['project-client','client',''],['project-revision','revision','V1'],['project-status','status','draft']]){
    const field=document.getElementById(id);if(document.activeElement!==field)field.value=currentProject[key]||fallback;
  }
  document.getElementById('editor-project-context').textContent=[currentProject.client || 'Storyboard',currentProject.revision || 'V1',projectStatusLabel(currentProject.status) || tr("En préparation")].join(' / ');
  syncBackupStatus();
}
function syncBackupStatus() {
  if(!currentProject)return;
  let backup=null;try{backup=JSON.parse(readPreference('storyboard-backup:'+currentProject.id,'null'));}catch(_){}
  const upToDate=backup && backup.revision===(currentProject.contentRevision||0);
  document.getElementById('backup-title').textContent=upToDate?tr("Copie exportée"):tr("Copie de sécurité");
  document.querySelector('.backup-card')?.classList.toggle('is-saved',!!upToDate);
  document.getElementById('backup-description').textContent=upToDate?tr("Un fichier a été exporté pour cette version. Conservez-le avec vos dossiers de production."):backup?tr("Le projet a changé depuis la dernière copie. Exportez une version à jour."):tr("Aucune copie exportée. Le projet est enregistré uniquement dans ce navigateur.");
}
function showSaveProblem() {
  const banner=document.getElementById('save-problem');if(!banner)return;
  banner.classList.toggle('hidden',!saveFailed);
  if(saveFailed)document.getElementById('save-problem-text').textContent=saveFailed.code==='PROJECT_CONFLICT'?saveFailed.message:tr("La sauvegarde dans ce navigateur a échoué. Exportez une copie pour conserver vos modifications, puis vérifiez l’espace disponible.");
}

function openHelp(tab='start') {
  const chosen=['start','data','about'].includes(tab)?tab:'start';
  document.querySelectorAll('[data-help-tab]').forEach(button=>{const selected=button.dataset.helpTab===chosen;button.setAttribute('aria-selected',selected);button.tabIndex=selected?0:-1;});
  document.querySelectorAll('[data-help-page]').forEach(section=>section.classList.toggle('hidden',section.dataset.helpPage!==chosen));
  document.getElementById('help-modal').style.display='flex';
}

async function openPdfPreview(){
  if(!currentProject || !frames.length)return;
  document.activeElement?.blur();closePdfPreview();
  pdfPreviewState.snapshot=snapshotForSave();pdfPreviewState.origin=currentProject;
  document.getElementById('pdf-preview-modal').style.display='flex';
  await refreshPdfPreview(normalizePdfSettings(currentProject.pdfSettings).quality);
}
async function renderPdfPreviewPage() {
  const state=pdfPreviewState,token=state.token;
  if(!state.document||state.rendering)return;
  state.rendering=true;
  document.getElementById('pdf-preview-prev').disabled=true;document.getElementById('pdf-preview-next').disabled=true;
  try {
    const page=await state.document.getPage(state.page);if(token!==state.token)return;
    const canvas=document.createElement('canvas'),viewport=page.getViewport({scale:1.7});
    canvas.id='pdf-preview-canvas';canvas.width=Math.round(viewport.width);canvas.height=Math.round(viewport.height);canvas.setAttribute('aria-label',tr("Page {0} du PDF",state.page));
    const task=page.render({canvasContext:canvas.getContext('2d'),viewport});state.render=task;await task.promise;
    if(token!==state.token)return;
    document.getElementById('pdf-preview-canvas').replaceWith(canvas);document.getElementById('pdf-loading').classList.add('hidden');
    document.getElementById('pdf-preview-page').textContent=`${state.page} / ${state.document.numPages}`;
  }catch(error){if(token===state.token&&error.name!=='RenderingCancelledException')showToast(tr("Page indisponible : ")+error.message);}
  finally{if(token===state.token){state.rendering=false;if(state.document){document.getElementById('pdf-preview-prev').disabled=state.page===1;document.getElementById('pdf-preview-next').disabled=state.page===state.document.numPages;}}}
}
function closePdfPreview(){
  pdfPreviewState.token++;pdfPreviewState.render?.cancel();pdfPreviewState.render=null;pdfPreviewState.rendering=false;
  pdfPreviewState.task?.destroy()?.catch(()=>{});pdfPreviewState.task=null;pdfPreviewState.document=null;pdfPreviewState.result=null;pdfPreviewState.snapshot=null;pdfPreviewState.origin=null;
  document.getElementById('pdf-preview-modal').style.display='none';
}




function bindProductEvents(){
  document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=uiIcon(el.dataset.icon);el.setAttribute('aria-hidden','true');});
  // Dark mode is set aside for now: always light, whatever was stored before
  applyTheme('light');
  document.querySelectorAll('[data-toggle-theme]').forEach(button=>button.addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')));
  document.querySelectorAll('[data-project-filter]').forEach(button=>button.addEventListener('click',()=>setProjectFilter(button.dataset.projectFilter)));
  document.querySelectorAll('[data-open-help]').forEach(button=>button.addEventListener('click',()=>openHelp(button.dataset.openHelp)));
  document.getElementById('help-close').addEventListener('click',()=>document.getElementById('help-modal').style.display='none');
  document.getElementById('help-modal').addEventListener('click',e=>{if(e.target.id==='help-modal')document.getElementById('help-close').click();});
  const tabs=[...document.querySelectorAll('[data-help-tab]')];
  tabs.forEach((button,i)=>{
    button.id='help-tab-'+button.dataset.helpTab;button.setAttribute('aria-controls','help-page-'+button.dataset.helpTab);
    const section=document.querySelector(`[data-help-page="${button.dataset.helpTab}"]`);section.id='help-page-'+button.dataset.helpTab;section.setAttribute('role','tabpanel');section.setAttribute('aria-labelledby',button.id);
    button.addEventListener('click',()=>openHelp(button.dataset.helpTab));
    button.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const next=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];openHelp(next.dataset.helpTab);next.focus();});
  });
  document.getElementById('confirmation-confirm').addEventListener('click',()=>finishStudioChoice(true));
  document.getElementById('confirmation-cancel').addEventListener('click',()=>finishStudioChoice(false));
  document.getElementById('confirmation-alternate').addEventListener('click',()=>finishStudioChoice('alternate'));
  document.getElementById('confirmation-modal').addEventListener('click',e=>{if(e.target.id==='confirmation-modal')finishStudioChoice(false);});
  for(const [id,key,label] of [['project-client','client',tr("Modification du client")],['project-revision','revision',tr("Modification de la version")],['project-status','status',tr("Modification du statut")]]){
    const field=document.getElementById(id);let history=null;
    field.addEventListener('focus',()=>{history={snapshot:captureEditorSnapshot(),value:field.value};});
    field.addEventListener('input',()=>{if(!currentProject)return;currentProject[key]=field.value;syncProjectDetails();scheduleSave();});
    field.addEventListener('blur',()=>{if(history && history.value!==field.value)pushHistory(label,history.snapshot);history=null;});
  }
  document.getElementById('btn-backup-copy').addEventListener('click',()=>document.getElementById('btn-export-project').click());
  document.getElementById('save-recover-export').addEventListener('click',()=>document.getElementById('btn-export-project').click());
  document.getElementById('save-recover-reload').addEventListener('click',async()=>{
    if(!currentProject)return;const id=currentProject.id;
    const yes=await askStudio({title:tr("Recharger le projet enregistré ?"),message:tr("Les modifications encore présentes dans cet onglet seront remplacées. Exportez une copie avant de continuer si vous souhaitez les conserver."),confirm:tr("Recharger le projet")});
    if(yes){resetSaveState();revokeAllUrls();if(currentProject?.coverObjectUrl)URL.revokeObjectURL(currentProject.coverObjectUrl);if(currentProject?.backCoverObjectUrl)URL.revokeObjectURL(currentProject.backCoverObjectUrl);await openProject(id).catch(err=>showToast(err.message));}
  });
  
  document.getElementById('pdf-preview-close').addEventListener('click',closePdfPreview);
  for(const [id,dir] of [['pdf-preview-prev',-1],['pdf-preview-next',1]])document.getElementById(id).addEventListener('click',()=>{if(pdfPreviewState.rendering || !pdfPreviewState.document)return;pdfPreviewState.page=Math.max(1,Math.min(pdfPreviewState.document.numPages,pdfPreviewState.page+dir));renderPdfPreviewPage();});
  document.getElementById('pdf-preview-acknowledge').addEventListener('change',e=>{document.getElementById('pdf-preview-download').disabled=!pdfPreviewState.result || !e.target.checked;});
  document.getElementById('pdf-preview-download').addEventListener('click',()=>{const result=pdfPreviewState.result;if(!result)return;downloadBlob(result.blob,result.filename);showToast(tr("PDF exporté"));});
}


// Contextual selection is distinct from the active frame (keyboard / presentation).
let selectedFrameIds = new Set();
let selectionAnchor = null;
function syncBatchSelection() {
  const valid=new Set(frames.map(f=>f.id));selectedFrameIds=new Set([...selectedFrameIds].filter(id=>valid.has(id)));
  frameList.querySelectorAll('.frame-card').forEach(card=>{const checked=selectedFrameIds.has(card.dataset.frameId);card.classList.toggle('batch-selected',checked);const input=card.querySelector('.frame-check');if(input)input.checked=checked;});
  document.querySelectorAll('.navigator-item').forEach(el=>el.classList.toggle('batch-selected',selectedFrameIds.has(el.dataset.frameId)));
  document.getElementById('batch-bar').classList.toggle('hidden',!selectedFrameIds.size);
  document.querySelector('.editor-workspace').classList.toggle('has-batch',!!selectedFrameIds.size);
  document.getElementById('batch-count').textContent=tr("{0} sélectionnée{1}",selectedFrameIds.size,selectedFrameIds.size>1?'s':'');
  document.getElementById('batch-select-all').textContent=selectedFrameIds.size===frames.length && frames.length?tr("Tout désélectionner"):tr("Tout sélectionner");
  document.getElementById('batch-select-all').disabled=!frames.length;
}
function clearBatchSelection() {selectedFrameIds.clear();selectionAnchor=null;syncBatchSelection();}
function toggleFrameSelection(id, extend = false) {
  if(extend && selectionAnchor && frames.some(f=>f.id===selectionAnchor)) {
    const a=frames.findIndex(f=>f.id===selectionAnchor), b=frames.findIndex(f=>f.id===id);
    frames.slice(Math.min(a,b),Math.max(a,b)+1).forEach(f=>selectedFrameIds.add(f.id));
  } else {
    if(selectedFrameIds.has(id))selectedFrameIds.delete(id);else selectedFrameIds.add(id);
    selectionAnchor=id;
  }
  selectFrame(id);syncBatchSelection();
}
function duplicateSelectedFrames() {
  const sources=frames.filter(f=>selectedFrameIds.has(f.id));
  if(!sources.length)return;
  if(frames.length+sources.length>MAX_FRAMES){showToast(tr("2 000 frames maximum par projet"));return;}
  pushHistory(tr("Duplication de la sélection"));
  const copies=sources.map(source=>{const f=makeFrame(source.imageBlob?{blob:source.imageBlob,mimeType:source.imageMimeType}:null);f.description=source.description;f.voiceover=source.voiceover;f.duration=source.duration||null;f.shot=source.shot||'';f.sketch=cloneSketch(source.sketch);f.activeTab=source.activeTab||globalNoteMode;return f;});
  const last=frames.findLastIndex(f=>selectedFrameIds.has(f.id));
  frames.splice(last+1,0,...copies);selectedFrameIds=new Set(copies.map(f=>f.id));selectedFrameId=copies[0].id;
  renderFrames();initSortable();scheduleSave();showToast(plural(copies.length,"{0} frame dupliquée","{0} frames dupliquées"));
}
function deleteSelectedFrames() {
  if(!selectedFrameIds.size)return;
  pushHistory(tr("Suppression de la sélection"));const entry=undoStack.at(-1),origin=currentProject,n=selectedFrameIds.size;
  selectedFrameIds.forEach(revokeUrl);frames=frames.filter(f=>!selectedFrameIds.has(f.id));
  if(selectedFrameIds.has(selectedFrameId))selectedFrameId=null;
  clearBatchSelection();renderFrames();initSortable();scheduleSave();
  showToast(plural(n,"{0} frame supprimée","{0} frames supprimées"),{label:tr("Annuler"),run:()=>{if(currentProject===origin && undoStack.at(-1)===entry)undo();else showToast(tr("Utilisez Annuler pour remonter l’historique."));}});
}
function moveSelectedFrames(beforeId = null) {
  const moving=frames.filter(f=>selectedFrameIds.has(f.id));if(!moving.length)return;
  const rest=frames.filter(f=>!selectedFrameIds.has(f.id));
  const position=beforeId===null?rest.length:rest.findIndex(f=>f.id===beforeId);
  if(position<0)return;
  const next=[...rest.slice(0,position),...moving,...rest.slice(position)];
  if(next.every((f,i)=>f===frames[i]))return;
  pushHistory(tr("Déplacement de la sélection"));frames=next;
  renderFrames();initSortable();scheduleSave();showToast(plural(moving.length,"{0} frame déplacée","{0} frames déplacées"));
}
function openBatchMove() {
  if(!selectedFrameIds.size)return;
  const select=document.getElementById('batch-move-target');select.replaceChildren();
  const rest=frames.filter(f=>!selectedFrameIds.has(f.id));
  for(const frame of rest){const option=document.createElement('option');option.value=frame.id;option.textContent=tr("Avant la frame {0}{1}",frames.indexOf(frame)+1,frame.sourceFilename?' · '+frame.sourceFilename:'');select.append(option);}
  const end=document.createElement('option');end.value='';end.textContent=tr("À la fin du storyboard");select.append(end);
  document.getElementById('batch-move-modal').style.display='flex';
}
function decorateFrame(card,frame,index) {
  const checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.className='frame-check';checkbox.checked=selectedFrameIds.has(frame.id);checkbox.setAttribute('aria-label',tr("Sélectionner la frame {0}",index+1));
  checkbox.addEventListener('click',e=>{e.stopPropagation();toggleFrameSelection(frame.id,e.shiftKey);});card.querySelector('.frame-card-header').prepend(checkbox);
  card.querySelectorAll('textarea').forEach(ta=>ta.maxLength=50000);
  card.addEventListener('click',e=>{if((e.ctrlKey||e.metaKey) && !e.target.closest('input,textarea,button,.drag-handle')){e.stopPropagation();toggleFrameSelection(frame.id,e.shiftKey);}});
  if(frame.sketch || !frame.imageBlob){const button=document.createElement('button');button.type='button';button.className='btn btn-ghost-text btn-sketch-frame';button.textContent=frame.sketch?tr("Modifier le croquis"):tr("Croquis");button.addEventListener('click',e=>{e.stopPropagation();openSketch(frame.id);});card.querySelector('.frame-footer-actions').prepend(button);}
  const img=card.querySelector('.frame-image-area img');if(img){img.loading='lazy';img.decoding='async';}
  card.classList.toggle('batch-selected',selectedFrameIds.has(frame.id));
  // Shot and duration sit at the end of the notes tab row
  const meta=document.createElement('div');meta.className='frame-meta';
  meta.innerHTML='<input class="frame-shot" maxlength="40" autocomplete="off" spellcheck="false"/><label class="frame-duration"><input class="frame-seconds" inputmode="decimal" maxlength="6" autocomplete="off"/><span>s</span></label>';
  const shot=meta.querySelector('.frame-shot'),seconds=meta.querySelector('.frame-seconds');
  shot.placeholder=tr("Plan");shot.setAttribute('aria-label',tr("Type de plan"));shot.value=frame.shot||'';
  seconds.placeholder='0';seconds.setAttribute('aria-label',tr("Durée en secondes"));seconds.value=formatSeconds(frame.duration);
  const live=()=>frames.find(f=>f.id===frame.id);
  const bindMeta=(input,field,label,read,show)=>{
    input.addEventListener('focus',()=>{textEditSnapshots.set(`${frame.id}:${field}`,{snapshot:captureEditorSnapshot(),value:input.value,label});selectFrame(frame.id);});
    input.addEventListener('input',()=>{const f=live(),next=read(input.value);if(!f||next===undefined)return;f[field]=next;syncWorkspace(false);scheduleSave();});
    input.addEventListener('blur',()=>{const f=live(),key=`${frame.id}:${field}`,entry=textEditSnapshots.get(key);textEditSnapshots.delete(key);if(f)input.value=show(f[field]);if(entry&&entry.value!==input.value)pushHistory(entry.label,entry.snapshot);});
    input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();input.blur();}});
  };
  bindMeta(shot,'shot',tr("Modification du plan"),cleanShot,value=>value||'');
  // Text that is not a duration leaves the previous value in place
  bindMeta(seconds,'duration',tr("Modification de la durée"),value=>parseDuration(value)??(String(value).trim()?undefined:null),formatSeconds);
  card.querySelector('.frame-desc-tabs').appendChild(meta);
}
function syncOutputSettings(){
  if(!currentProject)return;const settings=normalizePdfSettings(currentProject.pdfSettings);
  for(const key of ['front','back','metadata'])document.getElementById('pdf-'+key).checked=settings[key];
  const density=document.getElementById('pdf-density'),vertical=currentProject.frameRatio==='9/16';
  [...density.options].forEach((option,i)=>{option.textContent=tr(["{0} par page · grandes images","{0} par page · planche","{0} par page · planche contact"][i],(vertical?[3,5,10]:[2,6,12])[i]);});
  density.value=settings.density;
  const base=Math.ceil(frames.length/pdfGrid(currentProject).perPage)+Number(settings.front)+Number(settings.back);
  frameCountEl.textContent=tr("{0} frames · {1} pages PDF · A4 paysage",frames.length,base);
  document.getElementById('pdf-layout-note').textContent=tr("A4 paysage · {0} frames par page",pdfGrid(currentProject).perPage);
}
function bindUpgradeEvents() {
  document.getElementById('pdf-density').addEventListener('change',e=>{if(!currentProject)return;pushHistory(tr("Réglages PDF"));currentProject.pdfSettings={...normalizePdfSettings(currentProject.pdfSettings),density:e.target.value};syncOutputSettings();scheduleSave();});
  document.getElementById('batch-select-all').addEventListener('click',()=>{if(selectedFrameIds.size===frames.length)clearBatchSelection();else{selectedFrameIds=new Set(frames.map(f=>f.id));syncBatchSelection();}});
  document.getElementById('batch-clear').addEventListener('click',clearBatchSelection);
  document.getElementById('batch-duplicate').addEventListener('click',duplicateSelectedFrames);
  document.getElementById('batch-delete').addEventListener('click',deleteSelectedFrames);
  document.getElementById('batch-move').addEventListener('click',openBatchMove);
  document.getElementById('batch-move-cancel').addEventListener('click',()=>document.getElementById('batch-move-modal').style.display='none');
  document.getElementById('batch-move-confirm').addEventListener('click',()=>{moveSelectedFrames(document.getElementById('batch-move-target').value||null);document.getElementById('batch-move-modal').style.display='none';});
  document.getElementById('pdf-import-confirm').addEventListener('click',()=>finishPdfRange());
  document.getElementById('pdf-import-cancel').addEventListener('click',()=>finishPdfRange(true));
  document.getElementById('pdf-import-all').addEventListener('click',()=>{document.getElementById('pdf-import-range').value='1-'+document.getElementById('pdf-import-modal').dataset.total;document.getElementById('pdf-import-error').textContent='';});
  document.getElementById('pdf-import-range').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();finishPdfRange();}});
  document.getElementById('cancel-frame-import').addEventListener('click',()=>{importCancelled=true;if(pdfRangeResolver)finishPdfRange(true);showToast(tr("Import annulé. Les frames existantes sont conservées."));});
  for(const key of ['front','back','metadata'])document.getElementById('pdf-'+key).addEventListener('change',e=>{if(!currentProject)return;pushHistory(tr("Réglages PDF"));currentProject.pdfSettings={...normalizePdfSettings(currentProject.pdfSettings),[key]:key==='quality'?e.target.value:e.target.checked};syncOutputSettings();scheduleSave();});
  document.addEventListener('keydown',e=>{
    if(!isEditorOpen()||hasOpenDialog()||e.isComposing||e.target.matches?.('input,textarea,select')||e.target.isContentEditable)return;
    const command=e.ctrlKey||e.metaKey,key=e.key.toLowerCase();
    const consume=()=>{e.preventDefault();e.stopImmediatePropagation();};
    if(command&&key==='a'){consume();selectedFrameIds=new Set(frames.map(f=>f.id));syncBatchSelection();return;}
    if(key==='escape'&&selectedFrameIds.size){consume();clearBatchSelection();return;}
    if(!selectedFrameIds.size)return;
    if(command&&key==='d'){consume();duplicateSelectedFrames();return;}
    if(key==='delete'||key==='backspace'){consume();deleteSelectedFrames();return;}
  },true);
}


let globalNoteMode = readPreference('storyboard-notes','action')==='vo'?'vo':'action';
const SKETCH_TOOLS = ['pen','eraser','line','arrow','rect','ellipse'];
let sketchState = null;
function setGlobalNoteMode(mode) {
  if(!['action','vo'].includes(mode))return;
  document.activeElement?.blur();globalNoteMode=mode;storePreference('storyboard-notes',mode);
  frames.forEach(frame=>frame.activeTab=mode);
  frameList.querySelectorAll('.frame-card').forEach(card=>{
    card.querySelectorAll('.desc-tab').forEach(b=>{b.classList.toggle('active',b.dataset.tab===mode);b.setAttribute('aria-pressed',b.dataset.tab===mode);});
    card.querySelector('.desc-action').classList.toggle('hidden',mode!=='action');card.querySelector('.desc-vo').classList.toggle('hidden',mode!=='vo');
  });syncGlobalNoteMode();
}
function syncGlobalNoteMode(){
  for(const mode of ['action','vo'])document.getElementById('notes-'+mode).setAttribute('aria-pressed',frames.length?frames.every(f=>(f.activeTab||globalNoteMode)===mode):globalNoteMode===mode);
}
async function refreshPdfPreview(quality){
  const state=pdfPreviewState;if(!state.snapshot || !['compact','balanced','sharp'].includes(quality))return;
  const token=++state.token;state.render?.cancel();state.task?.destroy()?.catch(()=>{});state.task=null;state.document=null;state.render=null;state.result=null;state.rendering=false;state.page=1;
  state.snapshot.projectSnapshot.pdfSettings={...normalizePdfSettings(state.snapshot.projectSnapshot.pdfSettings),quality};
  if(currentProject===state.origin && normalizePdfSettings(currentProject.pdfSettings).quality!==quality){currentProject.pdfSettings={...normalizePdfSettings(currentProject.pdfSettings),quality};scheduleSave();}
  document.querySelectorAll('[data-pdf-quality]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pdfQuality===quality));
  for(const id of ['pdf-preview-download','pdf-preview-prev','pdf-preview-next'])document.getElementById(id).disabled=true;
  document.getElementById('pdf-preview-canvas').classList.add('hidden');document.getElementById('pdf-preview-size').textContent='';document.getElementById('pdf-preview-page').textContent='—';
  document.getElementById('pdf-preview-warnings').classList.add('hidden');document.getElementById('pdf-preview-acknowledge').checked=false;
  document.getElementById('pdf-loading').classList.remove('hidden');document.getElementById('pdf-loading').textContent=tr("Préparation du document…");
  try{
    // Each generation owns a settings snapshot; fast switches cannot change an earlier render.
    const project={...state.snapshot.projectSnapshot,pdfSettings:{...state.snapshot.projectSnapshot.pdfSettings}};
    const result=await exportStoryboardPdf(project,state.snapshot.frameSnapshot,{allowWarnings:true,returnBlob:true,isCancelled:()=>token!==state.token,onProgress:label=>{if(token===state.token)document.getElementById('pdf-loading').textContent=label;}});
    if(token!==state.token)return;
    const lib=await getPdfJs();if(token!==state.token)return;
    const task=lib.getDocument({data:new Uint8Array(await result.blob.arrayBuffer()),isEvalSupported:false});state.task=task;
    const doc=await task.promise;if(token!==state.token){doc.destroy();return;}state.document=doc;state.result=result;
    document.getElementById('pdf-preview-size').textContent=tr("{0} pages · {1} Mo",result.pages,(result.blob.size/1024/1024).toLocaleString(uiLanguage==='en'?'en-GB':'fr-FR',{minimumFractionDigits:1,maximumFractionDigits:1}));
    // A frame without an image is a normal state of a storyboard: it is said, not blocked.
    // Only what would print wrong (an unreadable image, characters replaced by "?") asks for a confirmation.
    const blocking=[],notes=[];
    const missing=result.warnings.missingImages;
    if(missing.length)notes.push(missing.length===1?tr("La frame {0} n’a pas d’image : un emplacement vide apparaît dans le PDF.",missing[0]):tr("Les frames {0} n’ont pas d’image : des emplacements vides apparaissent dans le PDF.",missing.join(', ')));
    if(result.warnings.imageErrors.length)blocking.push(tr("Images illisibles : frames ")+result.warnings.imageErrors.join(', ')+'.');
    for(const item of result.warnings.unsupportedCharacters||[])blocking.push(tr("{0} : caractères remplacés par « ? » ({1}).",item.context,item.characters));
    const box=document.getElementById('pdf-preview-warnings');
    document.getElementById('pdf-preview-warning-text').textContent=[...blocking,...notes].join(' ');
    box.classList.toggle('hidden',!blocking.length&&!notes.length);box.classList.toggle('is-note',!blocking.length);
    document.getElementById('pdf-preview-acknowledge').closest('label').classList.toggle('hidden',!blocking.length);
    document.getElementById('pdf-preview-download').disabled=!!blocking.length;
    await renderPdfPreviewPage();
  }catch(error){if(token!==state.token)return;document.getElementById('pdf-loading').textContent=tr("Aperçu indisponible : ")+error.message;document.getElementById('pdf-loading').classList.remove('hidden');document.getElementById('pdf-preview-download').disabled=true;}
}
function bindV12Events(){
  for(const mode of ['action','vo'])document.getElementById('notes-'+mode).addEventListener('click',()=>setGlobalNoteMode(mode));
  document.querySelectorAll('[data-pdf-quality]').forEach(button=>button.addEventListener('click',()=>{if(button.getAttribute('aria-pressed')!=='true')refreshPdfPreview(button.dataset.pdfQuality);}));
  bindSketchEvents();bindLanguageEvents();
}
function cloneSketch(value) { return value ? structuredClone(value) : null; }
function validateSketch(value) {
  if(value == null)return;
  if(!value || value.version!==1 || !Number.isInteger(value.width) || !Number.isInteger(value.height) || value.width<64 || value.height<64 || value.width>2400 || value.height>2400 || value.background!=='#F2F1EF' || !Array.isArray(value.strokes) || value.strokes.length>1000)throw new Error(tr("Croquis invalide"));
  let count=0;
  for(const stroke of value.strokes){
    if(!stroke || !SKETCH_TOOLS.includes(stroke.tool) || !['#070D0D','#FF5E1A'].includes(stroke.color) || !Number.isFinite(stroke.width) || stroke.width<1 || stroke.width>24 || !Array.isArray(stroke.points) || !stroke.points.length || stroke.points.length>10000)throw new Error(tr("Trait de croquis invalide"));
    count+=stroke.points.length;if(count>100000)throw new Error(tr("Croquis trop complexe"));
    for(const p of stroke.points)if(!p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || p.x<0 || p.y<0 || p.x>value.width || p.y>value.height)throw new Error(tr("Coordonnées de croquis invalides"));
  }
}
function drawSketchStroke(ctx,stroke,background) {
  const a=stroke.points[0],b=stroke.points.at(-1);if(!a)return;
  ctx.save();ctx.strokeStyle=ctx.fillStyle=stroke.tool==='eraser'?background:stroke.color;ctx.lineWidth=stroke.width;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
  if(stroke.tool==='rect')ctx.rect(a.x,a.y,b.x-a.x,b.y-a.y);
  else if(stroke.tool==='ellipse')ctx.ellipse((a.x+b.x)/2,(a.y+b.y)/2,Math.abs(b.x-a.x)/2,Math.abs(b.y-a.y)/2,0,0,Math.PI*2);
  else {ctx.moveTo(a.x,a.y);for(const p of stroke.points.slice(1))ctx.lineTo(p.x,p.y);}
  ctx.stroke();
  if(stroke.points.length===1 || (a.x===b.x && a.y===b.y && stroke.points.length===2)){ctx.beginPath();ctx.arc(a.x,a.y,stroke.width/2,0,Math.PI*2);ctx.fill();}
  if(stroke.tool==='arrow' && (a.x!==b.x || a.y!==b.y)){const angle=Math.atan2(b.y-a.y,b.x-a.x),head=Math.max(14,stroke.width*4);ctx.beginPath();ctx.moveTo(b.x-head*Math.cos(angle-.45),b.y-head*Math.sin(angle-.45));ctx.lineTo(b.x,b.y);ctx.lineTo(b.x-head*Math.cos(angle+.45),b.y-head*Math.sin(angle+.45));ctx.stroke();}
  ctx.restore();
}
function renderSketch() {
  const state=sketchState;if(!state)return;const canvas=document.getElementById('sketch-canvas'),ctx=canvas.getContext('2d');
  ctx.fillStyle=state.model.background;ctx.fillRect(0,0,canvas.width,canvas.height);
  for(const stroke of state.model.strokes)drawSketchStroke(ctx,stroke,state.model.background);
  if(state.pending)drawSketchStroke(ctx,state.pending,state.model.background);
  document.getElementById('sketch-undo').disabled=!state.undo.length || state.busy;
  document.getElementById('sketch-redo').disabled=!state.redo.length || state.busy;
  document.getElementById('sketch-clear').disabled=!state.model.strokes.length || state.busy;
  document.getElementById('sketch-save').disabled=!state.model.strokes.length || !state.dirty || state.busy || !!state.pending;
}
function openSketch(frameId=null) {
  if(!currentProject)return;document.activeElement?.blur();
  const frame=frameId?frames.find(f=>f.id===frameId):null;
  if(frameId && (!frame || (frame.imageBlob && !frame.sketch)))return;
  if(!frameId && frames.length>=MAX_FRAMES){showToast(tr("2 000 frames maximum par projet"));return;}
  const vertical=currentProject.frameRatio==='9/16';
  const model=cloneSketch(frame?.sketch)||{version:1,width:vertical?720:1280,height:vertical?1280:720,background:'#F2F1EF',strokes:[]};
  sketchState={origin:currentProject,frameId,model,tool:'pen',color:'#070D0D',width:4,undo:[],redo:[],pending:null,pointer:null,dirty:false,busy:false};
  const canvas=document.getElementById('sketch-canvas');canvas.width=model.width;canvas.height=model.height;canvas.classList.toggle('is-vertical',model.height>model.width);
  document.querySelectorAll('[data-sketch-tool]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sketchTool==='pen'));
  document.querySelectorAll('[data-sketch-color]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sketchColor==='#070D0D'));
  document.getElementById('sketch-width').value='4';document.getElementById('sketch-size').textContent=`${model.width} × ${model.height}`;
  document.getElementById('sketch-save').textContent=frameId?tr("Mettre à jour la frame"):tr("Ajouter au storyboard");
  document.getElementById('sketch-modal').style.display='flex';renderSketch();
}
function recordSketch(next) {const state=sketchState;if(!state || state.busy)return;state.undo.push(state.model.strokes);if(state.undo.length>100)state.undo.shift();state.redo=[];state.model.strokes=next;state.dirty=true;renderSketch();}
function sketchUndo(redo=false){const state=sketchState;if(!state || state.busy || state.pending)return;const from=redo?state.redo:state.undo,to=redo?state.undo:state.redo;if(!from.length)return;to.push(state.model.strokes);state.model.strokes=from.pop();state.dirty=true;renderSketch();}
async function closeSketch(){if(!sketchState || sketchState.busy)return;const state=sketchState;if(state.dirty && !(await askStudio({title:tr("Fermer le croquis ?"),message:tr("Les modifications du croquis ne seront pas conservées."),confirm:tr("Fermer sans enregistrer"),cancel:tr("Continuer à dessiner"),danger:true})))return;if(sketchState!==state)return;sketchState=null;document.getElementById('sketch-modal').style.display='none';}
async function saveSketch(){
  const state=sketchState;if(!state || state.busy || state.pending || !state.model.strokes.length || !state.dirty)return;
  if(state.origin!==currentProject)return;
  const existing=state.frameId?frames.find(f=>f.id===state.frameId):null;
  if(state.frameId && !existing)return;
  if(!existing && frames.length>=MAX_FRAMES){showToast(tr("2 000 frames maximum par projet"));return;}
  state.busy=true;renderSketch();
  try{
    const model=cloneSketch(state.model);validateSketch(model);
    const blob=await new Promise((resolve,reject)=>document.getElementById('sketch-canvas').toBlob(b=>b?resolve(b):reject(new Error(tr("Impossible de préparer le croquis"))),'image/png'));
    if(sketchState!==state || currentProject!==state.origin)return;
    pushHistory(existing?tr("Modification du croquis"):tr("Ajout de croquis"));
    const frame=existing||makeFrame({blob,mimeType:'image/png'});
    if(existing)setFrameImage(frame.id,{blob,mimeType:'image/png'},frame.sourceFilename,{skipHistory:true,deferRender:true});else frames.push(frame);
    frame.sketch=model;selectedFrameId=frame.id;
    sketchState=null;document.getElementById('sketch-modal').style.display='none';renderFrames();initSortable();scheduleSave();revealFrame(frame.id);
  }catch(error){showToast(error.message);}finally{if(sketchState===state){state.busy=false;renderSketch();}}
}
function bindSketchEvents(){
  document.getElementById('btn-sketch').addEventListener('click',()=>openSketch());
  for(const id of ['sketch-close','sketch-cancel'])document.getElementById(id).addEventListener('click',closeSketch);
  document.getElementById('sketch-save').addEventListener('click',saveSketch);
  document.getElementById('sketch-undo').addEventListener('click',()=>sketchUndo());
  document.getElementById('sketch-redo').addEventListener('click',()=>sketchUndo(true));
  document.getElementById('sketch-clear').addEventListener('click',()=>{if(sketchState?.model.strokes.length)recordSketch([]);});
  document.querySelectorAll('[data-sketch-tool]').forEach(button=>button.addEventListener('click',()=>{if(!sketchState || sketchState.busy)return;sketchState.tool=button.dataset.sketchTool;document.querySelectorAll('[data-sketch-tool]').forEach(b=>b.setAttribute('aria-pressed',b===button));}));
  document.querySelectorAll('[data-sketch-color]').forEach(button=>button.addEventListener('click',()=>{if(!sketchState || sketchState.busy)return;sketchState.color=button.dataset.sketchColor;document.querySelectorAll('[data-sketch-color]').forEach(b=>b.setAttribute('aria-pressed',b===button));}));
  document.getElementById('sketch-width').addEventListener('input',e=>{if(sketchState)sketchState.width=Number(e.target.value);});
  const canvas=document.getElementById('sketch-canvas');
  const point=e=>{const r=canvas.getBoundingClientRect();return {x:Math.max(0,Math.min(canvas.width,(e.clientX-r.left)*canvas.width/(r.width||canvas.width))),y:Math.max(0,Math.min(canvas.height,(e.clientY-r.top)*canvas.height/(r.height||canvas.height)))};};
  canvas.addEventListener('pointerdown',e=>{
    const state=sketchState;if(!state || state.busy || state.pointer!==null || e.button!==0)return;
    if(state.model.strokes.length>=1000 || state.model.strokes.reduce((n,s)=>n+s.points.length,0)>=90000){showToast(tr("Croquis trop complexe"));return;}
    e.preventDefault();state.pointer=e.pointerId;state.captured=false;
    state.pending={tool:state.tool,color:state.color,width:state.width,points:[point(e)]};
    try{canvas.setPointerCapture(e.pointerId);}catch(_){/* Capture is optional: the window listener below still ends the stroke. */}
    renderSketch();
  });
  canvas.addEventListener('gotpointercapture',e=>{if(sketchState?.pointer===e.pointerId)sketchState.captured=true;});
  canvas.addEventListener('pointermove',e=>{const state=sketchState;if(!state?.pending || state.pointer!==e.pointerId)return;e.preventDefault();const p=point(e),stroke=state.pending;
    if(['pen','eraser'].includes(stroke.tool)){const last=stroke.points.at(-1);if(stroke.points.length<10000 && Math.hypot(p.x-last.x,p.y-last.y)>.8)stroke.points.push(p);}else stroke.points=[stroke.points[0],p];renderSketch();
  });
  // A stroke always ends by being kept. Browsers can end it with pointerup, pointercancel or a lost
  // capture (Safari, trackpads, a release outside the window); discarding on those lost drawings.
  const finishStroke=(e,withPoint)=>{
    const state=sketchState;if(!state?.pending || state.pointer!==e.pointerId)return;
    const stroke=state.pending;
    if(withPoint){const p=point(e);if(['pen','eraser'].includes(stroke.tool)){if(stroke.points.length<10000)stroke.points.push(p);}else stroke.points=[stroke.points[0],p];}
    state.pending=null;state.pointer=null;state.captured=false;
    if(canvas.hasPointerCapture?.(e.pointerId))canvas.releasePointerCapture(e.pointerId);
    recordSketch([...state.model.strokes,stroke]);
  };
  canvas.addEventListener('pointerup',e=>{if(sketchState?.pending)e.preventDefault();finishStroke(e,true);});
  window.addEventListener('pointerup',e=>finishStroke(e,true));
  canvas.addEventListener('pointercancel',e=>finishStroke(e,false));
  // Only a capture that belonged to this stroke can end it (a late event from the previous stroke must not)
  canvas.addEventListener('lostpointercapture',e=>{if(sketchState?.captured)finishStroke(e,false);});
  document.getElementById('sketch-modal').addEventListener('keydown',e=>{if(!sketchState || e.target.matches('input'))return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.stopPropagation();sketchUndo(e.shiftKey);}});
}
Object.assign(EN,{"Dossiers":"Folders","Dossier":"Folder","← Tous les projets":"← All projects","Nouveau dossier":"New folder","+ Nouveau dossier":"+ New folder","Créer le dossier":"Create folder","Nom du dossier":"Folder name","Nom du nouveau dossier":"New folder name","Renommer le dossier":"Rename folder","Supprimer le dossier":"Delete folder","Supprimer le dossier ?":"Delete folder?","Le dossier « {0} » sera supprimé. Ses projets seront conservés dans « Sans dossier ».":"The folder “{0}” will be deleted. Its projects will be kept in “Unfiled”.","Dossier supprimé, projets conservés.":"Folder deleted; projects kept.","Sans dossier":"Unfiled","Ce dossier est vide":"This folder is empty","Créez un projet ici ou déplacez un projet existant dans ce dossier.":"Create a project here or move an existing project into this folder.","Saisissez un nom de dossier.":"Enter a folder name.","Le nom du dossier est limité à 80 caractères.":"Folder names are limited to 80 characters.","Un dossier porte déjà ce nom.":"A folder already has that name.","Ce dossier n’existe plus.":"This folder no longer exists.","Enregistrement interrompu.":"Saving was interrupted.","Actions du dossier":"Folder actions","Actions du dossier {0}":"Actions for folder {0}","Actions du projet":"Project actions","Actions du projet {0}":"Actions for project {0}","Déplacer le projet":"Move project","Déplacer vers un dossier…":"Move to folder…","Projet déplacé":"Project moved","Couverture du projet":"Project cover","Ajouter une couverture":"Add cover","Modifier la couverture":"Edit cover","Aperçu de la couverture":"Cover preview","Aucune image":"No image","Importer une image":"Upload image","Aperçu automatique":"Automatic preview","Cadrage":"Framing","Horizontal":"Horizontal","Vertical":"Vertical","Cette image apparaît uniquement sur la page d’accueil.":"This image appears only on the homepage.","Enregistrer":"Save","Couverture enregistrée":"Cover saved","Choisissez une image PNG, JPG, WebP ou SVG.":"Choose a PNG, JPG, WebP or SVG image.","Impossible de préparer la couverture.":"Could not prepare the cover.","Impossible de lire cette image.":"Could not read this image.","Couverture de la page d’accueil":"Homepage cover","Nom de dossier invalide":"Invalid folder name","Cadrage de couverture invalide":"Invalid cover framing","copie":"copy","Version 1.4 · Hors ligne":"Version 1.4 · Offline","STORYBOARD STUDIO · 1.4":"STORYBOARD STUDIO · 1.4","Storyboard Studio · 1.4":"Storyboard Studio · 1.4","Version 1.4":"Version 1.4","Dossiers et couvertures de projets sur la page d’accueil.":"Project folders and covers on the homepage.","PDF A4 paysage : deux frames horizontales ou trois verticales par page. Les notes longues continuent en fin de document. Les projets v1 à v5 sont importables.":"A4 landscape PDF: two horizontal frames or three vertical frames per page. Long notes continue at the end. Projects v1 to v5 can be imported."});
let homeFolders = [];
let homeFolderId = null; // null = all projects; 'unfiled' = no folder.
let homeFolderEditId = null;
let homeMoveProjectId = null;
let homeCoverState = null;
let homeMenuState = null;
let homeDbOpening = null;
let homeFolderBusy = false;
let homeMoveBusy = false;
const HOME_UNFILED = 'unfiled';
const HOME_NEW_FOLDER = '__new__';
const HOME_DRAG_TYPE = 'application/x-storyboard-project';
const HOME_FOLDER_DRAG_TYPE = 'application/x-storyboard-folder';

function homeIcon(name) { return uiIcon(name); }



function normalizeHomePosition(position) {
 const value=n=>Number.isFinite(Number(n))?Math.max(0,Math.min(100,Number(n))):50;
 return {x:value(position?.x),y:value(position?.y)};
}
function homeFolderFor(project) {return homeFolders.find(f=>f.id===project.folderId)||null;}
// Folders nest through parentId. A missing parent (or a loop) counts as the top level.
const homeFolderById=id=>homeFolders.find(f=>f.id===id)||null;
function homeFolderPath(folder,folders=homeFolders) {
 const path=[],seen=new Set();
 for(let at=folder;at&&!seen.has(at.id);at=folders.find(f=>f.id===at.parentId)){seen.add(at.id);path.unshift(at);}
 return path;
}
function homeFolderLabel(folder) {return homeFolderPath(folder).map(f=>f.name).join(' / ');}
function homeFolderChildren(parentId) {
 return homeFolders.filter(f=>(homeFolderById(f.parentId)?.id||null)===(parentId||null)).sort((a,b)=>a.name.localeCompare(b.name,uiLanguage,{numeric:true}));
}
// The folder itself and everything below it
function homeFolderSubtree(id,folders=homeFolders) {
 const ids=new Set([id]);
 for(let grew=true;grew;){grew=false;for(const f of folders)if(!ids.has(f.id)&&ids.has(f.parentId)){ids.add(f.id);grew=true;}}
 return ids;
}
// Every folder in reading order, each with its depth
function homeFolderTree(parentId=null,depth=0) {return homeFolderChildren(parentId).flatMap(folder=>[{folder,depth},...homeFolderTree(folder.id,depth+1)]);}
const sameFolderName=(a,b)=>a.toLocaleLowerCase()===b.toLocaleLowerCase();
const siblingFolders=(folders,parentId)=>folders.filter(f=>(f.parentId||null)===(parentId||null));
function homeSearchText(text) {return String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase(uiLanguage==='en'?'en':'fr');}
function validateHomeFolderName(value) {
 const name=String(value||'').trim();
 if(!name)throw new Error(tr('Saisissez un nom de dossier.'));
 if(name.length>80)throw new Error(tr('Le nom du dossier est limité à 80 caractères.'));
 return name;
}
async function homeWrite(stores,work) {
 const db=await openDB();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(stores,'readwrite');let result,problem;
  const fail=error=>{problem=error;try{tx.abort();}catch(_){};};
  tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(problem||tx.error);tx.onabort=()=>reject(problem||tx.error||new Error(tr('Enregistrement interrompu.')));
  try{work(tx,value=>{result=value;},fail);}catch(error){fail(error);}
 });
}
// Names are unique among neighbours only: two folders may each hold a "Sujet 1".
async function createHomeFolderRecord(value,{reuse=false,parentId=null}={}) {
 const name=validateHomeFolderName(value);
 return homeWrite(['folders'],(tx,done,fail)=>{
  const store=tx.objectStore('folders'),request=store.getAll();
  request.onsuccess=()=>{
   if(parentId&&!request.result.some(f=>f.id===parentId)){fail(new Error(tr('Ce dossier n’existe plus.')));return;}
   const existing=siblingFolders(request.result,parentId).find(f=>sameFolderName(f.name,name));
   if(existing){if(reuse)done(existing);else fail(new Error(tr('Un dossier porte déjà ce nom à cet endroit.')));return;}
   const now=Date.now(),folder={id:createLocalId(),name,parentId:parentId||null,createdAt:now,updatedAt:now};store.add(folder);done(folder);
  };
 });
}
async function updateHomeFolderRecord(id,{name:value,parentId}) {
 return homeWrite(['folders'],(tx,done,fail)=>{
  const store=tx.objectStore('folders'),request=store.getAll();
  request.onsuccess=()=>{
   const folders=request.result,folder=folders.find(f=>f.id===id);
   if(!folder){fail(new Error(tr('Ce dossier n’existe plus.')));return;}
   let name;try{name=value===undefined?folder.name:validateHomeFolderName(value);}catch(error){fail(error);return;}
   const parent=(parentId===undefined?folder.parentId:parentId)||null;
   if(parent&&!folders.some(f=>f.id===parent)&&parentId!==undefined){fail(new Error(tr('Ce dossier n’existe plus.')));return;}
   if(parent&&homeFolderSubtree(id,folders).has(parent)){fail(new Error(tr('Un dossier ne peut pas être rangé dans lui-même.')));return;}
   if(siblingFolders(folders,parent).some(f=>f.id!==id&&sameFolderName(f.name,name))){fail(new Error(tr('Un dossier porte déjà ce nom à cet endroit.')));return;}
   const updated={...folder,name,parentId:parent,updatedAt:Date.now()};store.put(updated);done(updated);
  };
 });
}
// Deleting a folder never deletes what it holds: its projects and its folders move up one level.
async function deleteHomeFolderRecord(id) {
 return homeWrite(['folders','projects'],(tx,done)=>{
  const folderStore=tx.objectStore('folders'),store=tx.objectStore('projects'),folderRequest=folderStore.getAll();
  folderRequest.onsuccess=()=>{
   const folders=folderRequest.result,folder=folders.find(f=>f.id===id);
   const parent=folders.some(f=>f.id===folder?.parentId)?folder.parentId:null;
   const taken=siblingFolders(folders,parent).filter(f=>f.id!==id).map(f=>f.name);
   for(const child of folders.filter(f=>f.parentId===id)){
    let name=child.name;for(let n=2;taken.some(t=>sameFolderName(t,name));n++)name=`${child.name.slice(0,74)} (${n})`;
    taken.push(name);folderStore.put({...child,name,parentId:parent});
   }
   folderStore.delete(id);
   const request=store.getAll();
   request.onsuccess=()=>{
    for(const project of request.result)if(project.folderId===id)store.put({...project,folderId:parent,storeRevision:(project.storeRevision||0)+1});
    done(parent);
   };
  };
 });
}
// Finds or creates a chain of nested folders (used when a project file brings its own)
async function ensureHomeFolderPath(names) {
 let folder=null;
 for(const name of names)folder=await createHomeFolderRecord(name,{reuse:true,parentId:folder?.id||null});
 return folder;
}
async function moveProjectHome(id,target,newName=null,newParent=null) {
 const name=newName===null?null:validateHomeFolderName(newName);
 return homeWrite(['projects','folders'],(tx,done,fail)=>{
  const store=tx.objectStore('projects'),request=store.get(id);
  request.onsuccess=()=>{
   const project=request.result;if(!project){fail(new Error(tr('Ce projet n’existe plus')));return;}
   const folderStore=tx.objectStore('folders'),folderRequest=folderStore.getAll();
   folderRequest.onsuccess=()=>{
    let folder=null;
    if(name!==null){
     const parentId=folderRequest.result.some(f=>f.id===newParent)?newParent:null;
     if(siblingFolders(folderRequest.result,parentId).some(f=>sameFolderName(f.name,name))){fail(new Error(tr('Un dossier porte déjà ce nom à cet endroit.')));return;}
     const now=Date.now();folder={id:createLocalId(),name,parentId,createdAt:now,updatedAt:now};folderStore.add(folder);
    }else if(target){folder=folderRequest.result.find(f=>f.id===target);if(!folder){fail(new Error(tr('Ce dossier n’existe plus.')));return;}}
    const saved={...project,folderId:folder?.id||null,storeRevision:(project.storeRevision||0)+1,updatedAt:Date.now()};store.put(saved);done(saved);
   };
  };
 });
}




// Folders folded in the sidebar, remembered on this device
const homeFoldedFolders=new Set((()=>{try{const value=JSON.parse(readPreference('storyboard-folders-folded','[]'));return Array.isArray(value)?value:[];}catch(_){return [];}})());
function setFolderFolded(id,folded) {
 if(folded)homeFoldedFolders.add(id);else homeFoldedFolders.delete(id);
 storePreference('storyboard-folders-folded',JSON.stringify([...homeFoldedFolders].filter(f=>homeFolderById(f))));
}
function setHomeFolder(id) {
 closeHomeMenu();projectFilter='active';
 homeFolderId=id===HOME_UNFILED?id:homeFolderById(id)?.id||null;
 // The open folder is always visible in the tree
 for(const parent of homeFolderPath(homeFolderById(homeFolderId)).slice(0,-1))if(homeFoldedFolders.has(parent.id))setFolderFolded(parent.id,false);
 document.getElementById('project-search').value='';renderProductGallery();
}

// ── Drag and drop: projects and folders can be dropped on any folder ──
let homeDraggedFolder=null;
function makeFolderDraggable(el,id) {
 el.draggable=true;
 el.addEventListener('dragstart',e=>{if(!e.dataTransfer)return;e.stopPropagation();homeDraggedFolder=id;e.dataTransfer.setData(HOME_FOLDER_DRAG_TYPE,id);e.dataTransfer.effectAllowed='move';});
 el.addEventListener('dragend',()=>{homeDraggedFolder=null;document.querySelectorAll('.is-drop-target').forEach(t=>t.classList.remove('is-drop-target'));});
}
// target: a folder id, or null for the top level. Projects and folders can be refused separately.
function makeFolderDropTarget(el,target,{projects=true,folders=true}={}) {
 const accepts=e=>{
  const types=e.dataTransfer?.types||[];
  if(types.includes(HOME_DRAG_TYPE))return projects;
  if(!types.includes(HOME_FOLDER_DRAG_TYPE)||!folders)return false;
  return !homeDraggedFolder||((homeFolderById(homeDraggedFolder)?.parentId||null)!==target&&!(target&&homeFolderSubtree(homeDraggedFolder).has(target)));
 };
 el.addEventListener('dragover',e=>{if(!accepts(e))return;e.preventDefault();e.dataTransfer.dropEffect='move';el.classList.add('is-drop-target');});
 el.addEventListener('dragleave',e=>{if(!el.contains(e.relatedTarget))el.classList.remove('is-drop-target');});
 el.addEventListener('drop',async e=>{
  el.classList.remove('is-drop-target');if(!accepts(e))return;e.preventDefault();
  const project=e.dataTransfer.getData(HOME_DRAG_TYPE),folder=e.dataTransfer.getData(HOME_FOLDER_DRAG_TYPE);
  try{
   if(project)await moveProjectHome(project,target);else if(folder)await updateHomeFolderRecord(folder,{parentId:target});else return;
   await refreshHomeLibrary();showToast(project?tr('Projet déplacé'):tr('Dossier déplacé'));
  }catch(error){showToast(error.message);}
 });
}

async function refreshHomeLibrary() {await buildProjectList();homeLibraryChannel?.postMessage('changed');}
const homeLibraryChannel=typeof BroadcastChannel==='function'?new BroadcastChannel('storyboard-library'):null;

const activeProjectsIn=ids=>homeProjects.filter(p=>projectGroup(p)==='active'&&ids.has(p.folderId)).length;
function renderHomeFolders() {
 const list=document.getElementById('home-folder-list');
 const tree=homeFolderTree(),parents=new Set(tree.map(({folder})=>homeFolderById(folder.parentId)?.id).filter(Boolean));
 list.classList.toggle('has-tree',parents.size>0);
 animateList(list,'.home-folder-row','folderId',()=>{
  list.replaceChildren();
  if(tree.length)list.appendChild(homeFolderRow({id:HOME_UNFILED,name:tr('Sans dossier')},0,homeProjects.filter(p=>projectGroup(p)==='active'&&!homeFolderFor(p)).length,false));
  for(const {folder,depth} of tree){
   if(homeFolderPath(folder).slice(0,-1).some(parent=>homeFoldedFolders.has(parent.id)))continue;
   list.appendChild(homeFolderRow(folder,depth,activeProjectsIn(homeFolderSubtree(folder.id)),parents.has(folder.id)));
  }
 });
 const select=document.getElementById('home-folder-select');select.replaceChildren();
 for(const [value,label] of [['',tr('Tous les projets')],...(tree.length?[[HOME_UNFILED,tr('Sans dossier')]]:[]),...tree.map(({folder})=>[folder.id,homeFolderLabel(folder)])]){const option=document.createElement('option');option.value=value;option.textContent=label;select.appendChild(option);}
 select.value=homeFolderId||'';select.classList.toggle('hidden',projectFilter!=='active');
}
function homeFolderRow(folder,depth,count,hasChildren) {
 const row=document.createElement('div');row.className='home-folder-row';row.dataset.folderId=folder.id;row.style.setProperty('--depth',Math.min(depth,5));
 const button=document.createElement('button');button.className='home-folder-link';button.type='button';button.setAttribute('aria-current',String(projectFilter==='active'&&homeFolderId===folder.id));button.title=folder.id===HOME_UNFILED?folder.name:homeFolderLabel(folder);
 button.innerHTML=homeIcon('folder')+'<span></span><b></b>';button.querySelector('span').textContent=folder.name;button.querySelector('b').textContent=count;button.addEventListener('click',()=>setHomeFolder(folder.id));row.appendChild(button);
 if(hasChildren){
  const folded=homeFoldedFolders.has(folder.id),toggle=document.createElement('button');
  toggle.type='button';toggle.className='home-folder-toggle';toggle.innerHTML=homeIcon('arrow');toggle.setAttribute('aria-expanded',String(!folded));toggle.setAttribute('aria-label',tr(folded?'Déplier {0}':'Replier {0}',folder.name));
  toggle.addEventListener('click',()=>{setFolderFolded(folder.id,!folded);renderHomeFolders();document.querySelector(`.home-folder-row[data-folder-id="${CSS.escape(folder.id)}"] .home-folder-toggle`)?.focus({preventScroll:true});});
  row.appendChild(toggle);
 }
 if(folder.id!==HOME_UNFILED){
  const options=document.createElement('button');options.className='btn btn-ghost btn-icon';options.type='button';options.innerHTML=homeIcon('more');options.setAttribute('aria-label',tr('Actions du dossier {0}',folder.name));options.setAttribute('aria-haspopup','menu');options.addEventListener('click',()=>openHomeMenu('folder',folder.id,options));row.appendChild(options);
  makeFolderDraggable(button,folder.id);makeFolderDropTarget(row,folder.id);
 }else makeFolderDropTarget(row,null,{folders:false});
 return row;
}

// ── In the page: the path to the open folder, and the folders it holds ──
function renderHomeFolderPath() {
 const path=document.getElementById('home-folder-path');path.replaceChildren();path.classList.toggle('hidden',!homeFolderId);
 if(!homeFolderId)return;
 for(const crumb of [{id:null,name:tr('Tous les projets')},...homeFolderPath(homeFolderById(homeFolderId)).slice(0,-1)]){
  const button=document.createElement('button');button.type='button';button.textContent=crumb.name;button.title=crumb.name;button.addEventListener('click',()=>setHomeFolder(crumb.id));
  makeFolderDropTarget(button,crumb.id);
  if(path.childElementCount){const slash=document.createElement('i');slash.textContent='/';slash.setAttribute('aria-hidden','true');path.appendChild(slash);}
  path.appendChild(button);
 }
}
function renderHomeSubfolders(query) {
 const grid=document.getElementById('home-subfolders'),open=projectFilter==='active'&&!query?homeFolderById(homeFolderId):null;
 const folders=open?homeFolderChildren(open.id):[];
 animateList(grid,'.home-subfolder','folderId',()=>{
  grid.replaceChildren(...folders.map(folder=>{
   const tile=document.createElement('div');tile.className='home-subfolder';tile.dataset.folderId=folder.id;
   const projects=activeProjectsIn(homeFolderSubtree(folder.id)),children=homeFolderChildren(folder.id).length;
   tile.innerHTML='<button class="home-subfolder-open" type="button">'+homeIcon('folder')+'<span><strong></strong><small></small></span></button>';
   const button=tile.querySelector('button');tile.querySelector('strong').textContent=folder.name;button.title=folder.name;
   tile.querySelector('small').textContent=[projects?countLabel(projects,'{0} projet','{0} projets'):'',children?countLabel(children,'{0} dossier','{0} dossiers'):''].filter(Boolean).join(' · ')||tr('Vide');
   button.addEventListener('click',()=>setHomeFolder(folder.id));
   const options=document.createElement('button');options.type='button';options.className='btn btn-ghost btn-icon project-options';options.innerHTML=homeIcon('more');options.setAttribute('aria-label',tr('Actions du dossier {0}',folder.name));options.setAttribute('aria-haspopup','menu');options.addEventListener('click',()=>openHomeMenu('folder',folder.id,options));tile.appendChild(options);
   makeFolderDraggable(button,folder.id);makeFolderDropTarget(tile,folder.id);
   return tile;
  }));
 });
 grid.classList.toggle('hidden',!folders.length);
 return folders.length;
}
// French counts zero as singular, English as plural
function countLabel(n,one,many) {return tr((uiLanguage==='fr'?n<2:n===1)?one:many,n);}

function closeHomeMenu(restore=false) {
 const menu=document.getElementById('home-action-menu');if(!menu)return;
 const anchor=homeMenuState?.anchor;if(anchor?.isConnected)anchor.setAttribute('aria-expanded','false');
 homeMenuState=null;menu.classList.add('hidden');if(restore&&anchor?.isConnected)anchor.focus();
}
function openHomeMenu(kind,id,anchor) {
 if(homeMenuState?.anchor===anchor){closeHomeMenu(true);return;}
 closeHomeMenu();const menu=document.getElementById('home-action-menu');menu.replaceChildren();homeMenuState={kind,id,anchor};anchor.setAttribute('aria-expanded','true');
 const project=kind==='project'?homeProjects.find(p=>p.id===id):null;
 if(kind==='project'&&!project){closeHomeMenu(true);return;}
 const entries=kind==='folder'?[
  ['new-subfolder','folder',tr('Nouveau sous-dossier')],['rename','rename',tr('Renommer ou déplacer…')],null,['remove-folder','trash',tr('Supprimer le dossier')]
 ]:projectGroup(project)==='trash'?[
  ['restore','restore',tr('Restaurer le projet')],['delete','trash',tr('Supprimer définitivement')]
 ]:[
  ['rename','rename',tr('Renommer')],['cover','image',project.thumbnailBlob?tr('Modifier la couverture'):tr('Ajouter une couverture')],['move','move',tr('Déplacer vers un dossier…')],null,
  ['copy','copy',tr('Dupliquer le projet')],[projectGroup(project)==='archived'?'unarchive':'archive',projectGroup(project)==='archived'?'restore':'archive',projectGroup(project)==='archived'?tr('Remettre en production'):tr('Archiver le projet')],['trash','trash',tr('Mettre à la corbeille')]
 ];
 menu.setAttribute('aria-label',kind==='folder'?tr('Actions du dossier'):tr('Actions du projet'));
 for(const entry of entries){
  if(!entry){const rule=document.createElement('div');rule.className='home-menu-separator';rule.setAttribute('role','separator');menu.appendChild(rule);continue;}
  const [action,icon,label]=entry,button=document.createElement('button');button.type='button';button.setAttribute('role','menuitem');button.dataset.homeAction=action;button.innerHTML=homeIcon(icon)+'<span></span>';button.querySelector('span').textContent=label;
  if(['delete','trash','remove-folder'].includes(action))button.className='is-danger';
  button.addEventListener('click',()=>{closeHomeMenu(true);Promise.resolve(runHomeMenuAction(kind,id,action)).catch(error=>showToast(error.message));});menu.appendChild(button);
 }
 menu.classList.remove('hidden');const box=anchor.getBoundingClientRect();menu.style.left=Math.max(10,Math.min(innerWidth-menu.offsetWidth-10,box.right-menu.offsetWidth))+'px';menu.style.top=Math.max(10,Math.min(innerHeight-menu.offsetHeight-10,box.bottom+4))+'px';menu.querySelector('button')?.focus();
}
async function runHomeMenuAction(kind,id,action) {
 if(kind==='folder'){
  if(action==='rename'){openHomeFolderDialog(id);return;}
  if(action==='new-subfolder'){openHomeFolderDialog(null,id);return;}
  const folder=homeFolders.find(f=>f.id===id);if(!folder)return;
  const parent=homeFolderById(folder.parentId);
  const message=parent?tr('Le dossier « {0} » sera supprimé. Ses projets et ses sous-dossiers seront conservés dans « {1} ».',folder.name,parent.name):homeFolderChildren(id).length?tr('Le dossier « {0} » sera supprimé. Ses projets seront conservés dans « Sans dossier » et ses sous-dossiers remonteront d’un niveau.',folder.name):tr('Le dossier « {0} » sera supprimé. Ses projets seront conservés dans « Sans dossier ».',folder.name);
  if(!await askStudio({title:tr('Supprimer le dossier ?'),message,confirm:tr('Supprimer le dossier'),danger:true}))return;
  await deleteHomeFolderRecord(id);if(homeFolderId===id)homeFolderId=parent?.id||null;await refreshHomeLibrary();showToast(tr('Dossier supprimé, projets conservés.'));return;
 }
 const project=homeProjects.find(p=>p.id===id);if(!project)return;
 if(action==='rename'){startProjectRename(id);return;}
 if(action==='cover')return openHomeCover(id);
 if(action==='move'){openHomeMoveDialog(project);return;}
 return runProjectAction(action,project);
}

function fillFolderSelect(select,options,value) {
 select.replaceChildren(...options.map(([id,label])=>{const option=document.createElement('option');option.value=id;option.textContent=label;return option;}));select.value=value;
}
// Creates a folder (inside parentId when given) or edits one: its name and where it sits.
function openHomeFolderDialog(id=null,parentId=null) {
 const folder=id?homeFolderById(id):null;if(id&&!folder)return;
 homeFolderEditId=id;document.getElementById('home-folder-title').textContent=folder?tr('Modifier le dossier'):tr('Nouveau dossier');
 document.getElementById('home-folder-name').value=folder?.name||'';document.getElementById('home-folder-error').textContent='';
 const own=folder?homeFolderSubtree(folder.id):new Set(),places=homeFolderTree().filter(entry=>!own.has(entry.folder.id));
 fillFolderSelect(document.getElementById('home-folder-parent'),[['',tr('Au premier niveau')],...places.map(entry=>[entry.folder.id,homeFolderLabel(entry.folder)])],homeFolderById(folder?folder.parentId:parentId)?.id||'');
 document.getElementById('home-folder-place').classList.toggle('hidden',!places.length);
 document.getElementById('home-folder-save').textContent=folder?tr('Enregistrer'):tr('Créer le dossier');
 document.getElementById('home-folder-modal').style.display='flex';document.getElementById('home-folder-name').focus();document.getElementById('home-folder-name').select();
}
function openHomeMoveDialog(project) {
 homeMoveProjectId=project.id;const select=document.getElementById('home-move-target');
 fillFolderSelect(select,[['',tr('Sans dossier')],...homeFolderTree().map(({folder})=>[folder.id,homeFolderLabel(folder)]),[HOME_NEW_FOLDER,tr('+ Nouveau dossier')]],homeFolderFor(project)?.id||'');
 const here=homeFolderById(homeFolderId);document.getElementById('home-move-new-label').textContent=here?tr('Nom du nouveau dossier, dans « {0} »',here.name):tr('Nom du nouveau dossier');document.getElementById('home-move-project-name').textContent=project.name||DEFAULT_PROJECT_NAME;
 document.getElementById('home-move-new-name').value='';document.getElementById('home-move-error').textContent='';document.getElementById('home-move-new').classList.add('hidden');
 document.getElementById('home-move-modal').style.display='flex';select.focus();
}

async function makeHomeCoverImage(file) {
 if(!/\.(png|jpe?g|webp|svg)$/i.test(file.name)&&!['image/png','image/jpeg','image/webp','image/svg+xml'].includes(file.type))throw new Error(tr('Choisissez une image PNG, JPG, WebP ou SVG.'));
 const data=await fileToImageBlob(file),url=URL.createObjectURL(data.blob);
 try{
  const image=await loadImage(url),width=image.naturalWidth||image.width,height=image.naturalHeight||image.height;
  const scale=Math.min(1,1600/Math.max(width,height));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale));
  canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
  const blob=await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error(tr('Impossible de préparer la couverture.'))),'image/webp',.92));
  return {blob,mimeType:blob.type||'image/webp'};
 }finally{URL.revokeObjectURL(url);}
}

async function openHomeCover(id) {
 const project=await getProject(id);if(!project)throw new Error(tr('Ce projet n’existe plus'));
 if(homeCoverState)closeHomeCover();
 const state={id,project,blob:project.thumbnailBlob||null,mimeType:project.thumbnailMimeType||null,position:normalizeHomePosition(project.thumbnailPosition),dirty:false,busy:false,saving:false,url:null,renderToken:0,uploadToken:0};homeCoverState=state;
 document.getElementById('home-cover-project-name').textContent=project.name||DEFAULT_PROJECT_NAME;document.getElementById('home-cover-error').textContent='';
 document.getElementById('home-cover-input').value='';document.getElementById('home-cover-modal').style.display='flex';
 await renderHomeCover(state);
}
function closeHomeCover() {
 if(homeCoverState?.saving)return;
 if(homeCoverState?.url)URL.revokeObjectURL(homeCoverState.url);
 homeCoverState=null;document.getElementById('home-cover-image').removeAttribute('src');document.getElementById('home-cover-modal').style.display='none';document.getElementById('home-cover-input').value='';
}
// Which way the image overflows the 16:10 card, and so can be reframed.
function homeCoverAxes(state) {
 const ratio=(state.width||0)/(state.height||1);
 return {x:!!state.blob&&ratio>1.605,y:!!state.blob&&state.height>0&&ratio<1.595};
}
function syncHomeCoverControls() {
 const state=homeCoverState;if(!state)return;
 const idle=!state.busy&&!state.saving;
 document.getElementById('home-cover-save').disabled=!idle||!state.dirty;
 document.getElementById('home-cover-upload').disabled=!idle;
 document.getElementById('home-cover-reset').classList.toggle('hidden',!state.blob);
 document.getElementById('home-cover-reset').disabled=!idle;
 document.getElementById('home-cover-cancel').disabled=state.saving;
 document.getElementById('home-cover-dismiss').disabled=state.saving;
 const axes=homeCoverAxes(state),movable=idle&&(axes.x||axes.y);
 const stage=document.getElementById('home-cover-preview');
 stage.classList.toggle('is-movable',movable);
 stage.tabIndex=movable?0:-1;
 stage.setAttribute('aria-label',movable?tr('Aperçu de la couverture. Glissez ou utilisez les flèches pour recadrer.'):tr('Aperçu de la couverture'));
 document.getElementById('home-cover-hint').classList.toggle('hidden',!movable);
 document.getElementById('home-cover-image').style.objectPosition=`${state.blob?state.position.x:50}% ${state.blob?state.position.y:50}%`;
 document.getElementById('home-cover-upload').querySelector('span').textContent=state.blob?tr('Changer d’image'):tr('Importer une image');
 const source=document.getElementById('home-cover-source');
 source.textContent=state.busy?tr('Préparation de l’image…'):state.blob?(state.width?tr('Image importée · {0} × {1}',state.width,state.height):tr('Image importée')):state.project.coverBlob?tr('Aperçu automatique · couverture du PDF'):state.hasFrame?tr('Aperçu automatique · première frame'):tr('Aucune image pour l’instant');
}
async function renderHomeCover(state) {
 const token=++state.renderToken;if(state.url){URL.revokeObjectURL(state.url);state.url=null;}
 const image=document.getElementById('home-cover-image'),placeholder=document.getElementById('home-cover-placeholder');image.classList.add('hidden');image.removeAttribute('src');placeholder.classList.remove('hidden');
 state.width=state.height=0;syncHomeCoverControls();
 let blob=state.blob||state.project.coverBlob;
 if(!blob){const framesMeta=homeFrameMeta.filter(f=>f.projectId===state.id).sort((a,b)=>a.order-b.order);if(framesMeta[0])blob=(await getOne('images',framesMeta[0].id))?.blob;state.hasFrame=!!blob;syncHomeCoverControls();}
 if(homeCoverState!==state||token!==state.renderToken||!blob)return;
 const url=URL.createObjectURL(blob);state.url=url;
 try{
  const decoded=await loadImage(url);if(homeCoverState!==state||token!==state.renderToken)return;
  state.width=decoded.naturalWidth||decoded.width;state.height=decoded.naturalHeight||decoded.height;image.src=url;image.classList.remove('hidden');placeholder.classList.add('hidden');syncHomeCoverControls();
 }catch(error){if(homeCoverState===state&&token===state.renderToken)document.getElementById('home-cover-error').textContent=tr('Impossible de lire cette image.');}
}
async function importHomeCover(file) {
 const state=homeCoverState;if(!state||state.busy||state.saving||!file)return;
 const token=++state.uploadToken;state.busy=true;syncHomeCoverControls();document.getElementById('home-cover-error').textContent='';
 try{
  const image=await makeHomeCoverImage(file);if(homeCoverState!==state||token!==state.uploadToken)return;
  state.blob=image.blob;state.mimeType=image.mimeType;state.position={x:50,y:50};state.dirty=true;await renderHomeCover(state);
 }catch(error){if(homeCoverState===state)document.getElementById('home-cover-error').textContent=error.message;}
 finally{if(homeCoverState===state){state.busy=false;syncHomeCoverControls();}}
}

function bindHomeLibraryEvents() {
 document.getElementById('btn-new-folder').addEventListener('click',()=>openHomeFolderDialog(null,homeFolderId));
 document.getElementById('sidebar-new-folder').innerHTML=homeIcon('plus');document.getElementById('sidebar-new-folder').addEventListener('click',()=>openHomeFolderDialog());
 makeFolderDropTarget(document.querySelector('.home-folders-heading'),null,{projects:false});
 document.getElementById('home-folder-options').innerHTML=homeIcon('more');document.getElementById('home-folder-options').addEventListener('click',e=>{if(homeFolderId&&homeFolderId!==HOME_UNFILED)openHomeMenu('folder',homeFolderId,e.currentTarget);});
 document.getElementById('home-folder-select').addEventListener('change',e=>setHomeFolder(e.target.value||null));
 document.getElementById('home-folder-cancel').addEventListener('click',()=>{if(!homeFolderBusy)document.getElementById('home-folder-modal').style.display='none';});
 document.getElementById('home-move-cancel').addEventListener('click',()=>{if(!homeMoveBusy)document.getElementById('home-move-modal').style.display='none';});
 document.getElementById('home-folder-form').addEventListener('submit',async e=>{
  e.preventDefault();if(homeFolderBusy)return;homeFolderBusy=true;const button=document.getElementById('home-folder-save');button.disabled=true;
  try{
   const name=document.getElementById('home-folder-name').value;
   const parentId=document.getElementById('home-folder-parent').value||null,editing=homeFolderEditId;
   const folder=editing?await updateHomeFolderRecord(editing,{name,parentId}):await createHomeFolderRecord(name,{parentId});
   document.getElementById('home-folder-modal').style.display='none';
   // Editing stays where you are. A new folder opens, unless it sits in another one: then its parent does, ready for the next.
   if(!editing){homeFolderId=parentId||folder.id;projectFilter='active';document.getElementById('project-search').value='';}
   if(parentId&&homeFoldedFolders.has(parentId))setFolderFolded(parentId,false);
   await refreshHomeLibrary();
  }catch(error){document.getElementById('home-folder-error').textContent=error.message;}
  finally{homeFolderBusy=false;button.disabled=false;}
 });
 document.getElementById('home-move-target').addEventListener('change',e=>{const creating=e.target.value===HOME_NEW_FOLDER;document.getElementById('home-move-new').classList.toggle('hidden',!creating);if(creating)document.getElementById('home-move-new-name').focus();});
 document.getElementById('home-move-form').addEventListener('submit',async e=>{
  e.preventDefault();if(homeMoveBusy)return;homeMoveBusy=true;const button=document.getElementById('home-move-save');button.disabled=true;
  try{
   const target=document.getElementById('home-move-target').value;await moveProjectHome(homeMoveProjectId,target===HOME_NEW_FOLDER?null:target||null,target===HOME_NEW_FOLDER?document.getElementById('home-move-new-name').value:null,homeFolderId);
   document.getElementById('home-move-modal').style.display='none';await refreshHomeLibrary();showToast(tr('Projet déplacé'));
  }catch(error){document.getElementById('home-move-error').textContent=error.message;}
  finally{homeMoveBusy=false;button.disabled=false;}
 });
 document.getElementById('home-cover-cancel').addEventListener('click',closeHomeCover);
 document.getElementById('home-cover-upload').addEventListener('click',()=>document.getElementById('home-cover-input').click());
 document.getElementById('home-cover-input').addEventListener('change',e=>{const file=e.target.files[0];e.target.value='';importHomeCover(file);});
 document.getElementById('home-cover-reset').addEventListener('click',()=>{const state=homeCoverState;if(!state||state.busy||state.saving)return;state.blob=null;state.mimeType=null;state.position={x:50,y:50};state.dirty=true;renderHomeCover(state);});
 document.getElementById('home-cover-dismiss').addEventListener('click',closeHomeCover);
 // Reframing: the image follows the pointer, as if sliding it behind the card's window
 const stage=document.getElementById('home-cover-preview');
 const moveCover=(dx,dy)=>{const state=homeCoverState;if(!state)return;const axes=homeCoverAxes(state);const next={x:axes.x?Math.max(0,Math.min(100,state.position.x+dx)):state.position.x,y:axes.y?Math.max(0,Math.min(100,state.position.y+dy)):state.position.y};if(next.x===state.position.x&&next.y===state.position.y)return;state.position=next;state.dirty=true;syncHomeCoverControls();};
 let coverDrag=null;
 stage.addEventListener('pointerdown',e=>{if(!stage.classList.contains('is-movable')||e.button!==0)return;e.preventDefault();const state=homeCoverState,box=stage.getBoundingClientRect();const scale=Math.max(box.width/state.width,box.height/state.height);
  // How far the image overflows on each axis, in screen pixels: dragging across it covers 0–100%
  coverDrag={id:e.pointerId,x:e.clientX,y:e.clientY,spanX:Math.max(1,state.width*scale-box.width),spanY:Math.max(1,state.height*scale-box.height)};try{stage.setPointerCapture(e.pointerId);}catch(_){}stage.classList.add('is-moving');});
 stage.addEventListener('pointermove',e=>{if(!coverDrag||e.pointerId!==coverDrag.id)return;const dx=e.clientX-coverDrag.x,dy=e.clientY-coverDrag.y;coverDrag.x=e.clientX;coverDrag.y=e.clientY;moveCover(-dx/coverDrag.spanX*100,-dy/coverDrag.spanY*100);});
 const endCoverDrag=e=>{if(!coverDrag||e.pointerId!==coverDrag.id)return;coverDrag=null;stage.classList.remove('is-moving');};
 stage.addEventListener('pointerup',endCoverDrag);stage.addEventListener('pointercancel',endCoverDrag);stage.addEventListener('lostpointercapture',endCoverDrag);
 stage.addEventListener('keydown',e=>{if(!stage.classList.contains('is-movable'))return;const step=e.shiftKey?10:2;const move={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[e.key];if(!move)return;e.preventDefault();moveCover(...move);});
 stage.addEventListener('dblclick',()=>{const state=homeCoverState;if(!state||!stage.classList.contains('is-movable'))return;state.position={x:50,y:50};state.dirty=true;syncHomeCoverControls();});
 stage.addEventListener('dragover',e=>{if(e.dataTransfer?.types.includes('Files')){e.preventDefault();e.dataTransfer.dropEffect='copy';stage.classList.add('is-dropping');}});
 stage.addEventListener('dragleave',()=>stage.classList.remove('is-dropping'));
 stage.addEventListener('drop',e=>{stage.classList.remove('is-dropping');if(!e.dataTransfer?.files.length)return;e.preventDefault();e.stopPropagation();importHomeCover(e.dataTransfer.files[0]);});
 document.getElementById('home-cover-form').addEventListener('submit',async e=>{
  e.preventDefault();const state=homeCoverState;if(!state||state.busy||state.saving||!state.dirty)return;state.saving=true;syncHomeCoverControls();
  try{
   await patchProjectMetadata(state.id,{thumbnailBlob:state.blob,thumbnailMimeType:state.blob?state.mimeType:null,thumbnailPosition:normalizeHomePosition(state.position)});
   state.saving=false;closeHomeCover();await refreshHomeLibrary();showToast(tr('Couverture enregistrée'));
  }catch(error){document.getElementById('home-cover-error').textContent=error.message;state.saving=false;syncHomeCoverControls();}
 });
 for(const [id,close] of [['home-folder-modal','home-folder-cancel'],['home-move-modal','home-move-cancel'],['home-cover-modal','home-cover-cancel']])document.getElementById(id).addEventListener('click',e=>{if(e.target.id===id)document.getElementById(close).click();});
 document.addEventListener('pointerdown',e=>{if(homeMenuState&&!e.target.closest('#home-action-menu')&&!homeMenuState.anchor.contains(e.target))closeHomeMenu();});
 document.getElementById('home-action-menu').addEventListener('keydown',e=>{
  const buttons=[...e.currentTarget.querySelectorAll('button')],index=buttons.indexOf(document.activeElement);
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeHomeMenu(true);return;}
  if(e.key==='Tab'){closeHomeMenu(true);return;}
  if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;e.preventDefault();
  buttons[e.key==='Home'?0:e.key==='End'?buttons.length-1:(index+(e.key==='ArrowDown'?1:buttons.length-1))%buttons.length]?.focus();
 });
 window.addEventListener('resize',()=>closeHomeMenu());document.querySelector('.home-main').addEventListener('scroll',()=>closeHomeMenu(),{passive:true});
 const refresh=()=>{if(!isEditorOpen()&&!hasOpenDialog()&&!homeMenuState)buildProjectList().catch(error=>showToast(error.message));};
 window.addEventListener('focus',refresh);if(homeLibraryChannel)homeLibraryChannel.onmessage=refresh;
}

// ══════════════════════════════════════════════════════════
// MENUS — each native <select> stays the source of truth (value,
// options, change events); a drawn trigger and list replace its OS menu.
// ══════════════════════════════════════════════════════════
const NATIVE_SELECT_VALUE = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
const NATIVE_SELECT_INDEX = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'selectedIndex');
let selectMenuState = null;

function enhanceSelect(select) {
  if (select.dataset.enhanced) return;
  select.dataset.enhanced = 'true';
  const wrap = document.createElement('span');
  wrap.className = 'select' + (select.classList.contains('home-folder-mobile') ? ' home-folder-mobile' : '');
  select.parentNode.insertBefore(wrap, select);
  wrap.appendChild(select);
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'select-trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.innerHTML = '<span class="select-value"></span>';
  wrap.appendChild(trigger);
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  const sync = () => {
    const option = select.options[select.selectedIndex];
    const text = option ? option.textContent.trim() : '';
    const name = select.getAttribute('aria-label') || select.labels?.[0]?.firstChild?.textContent?.trim() || '';
    trigger.querySelector('.select-value').textContent = text;
    trigger.setAttribute('aria-label', name ? `${name} : ${text}` : text);
    trigger.disabled = select.disabled;
  };
  Object.defineProperty(select, 'value', { configurable:true, get() { return NATIVE_SELECT_VALUE.get.call(this); }, set(v) { NATIVE_SELECT_VALUE.set.call(this, v); sync(); } });
  Object.defineProperty(select, 'selectedIndex', { configurable:true, get() { return NATIVE_SELECT_INDEX.get.call(this); }, set(v) { NATIVE_SELECT_INDEX.set.call(this, v); sync(); } });
  new MutationObserver(sync).observe(select, { childList:true, subtree:true, characterData:true, attributes:true });
  select.addEventListener('change', sync);
  select.addEventListener('focus', () => trigger.focus());
  trigger.addEventListener('click', () => selectMenuState?.trigger === trigger ? closeSelectMenu(true) : openSelectMenu(select, trigger));
  trigger.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); openSelectMenu(select, trigger); } });
  sync();
}

function openSelectMenu(select, trigger) {
  closeSelectMenu();
  closeHomeMenu();
  const menu = document.createElement('div');
  menu.className = 'select-menu';
  menu.setAttribute('role', 'listbox');
  [...select.options].forEach((option, index) => {
    if (option.hidden) return;
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'select-option';
    item.setAttribute('role', 'option');
    item.setAttribute('aria-selected', String(index === select.selectedIndex));
    item.disabled = option.disabled;
    item.dataset.index = index;
    item.textContent = option.textContent.trim();
    menu.appendChild(item);
  });
  (trigger.closest('.format-modal-overlay') || document.body).appendChild(menu);
  const rect = trigger.getBoundingClientRect();
  menu.style.minWidth = `${Math.round(rect.width)}px`;
  const height = menu.offsetHeight, width = menu.offsetWidth;
  const below = window.innerHeight - rect.bottom - 8;
  const top = below >= height || rect.top < height ? rect.bottom + 6 : rect.top - height - 6;
  menu.style.top = `${Math.max(8, Math.round(top))}px`;
  menu.style.left = `${Math.round(Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)))}px`;
  trigger.setAttribute('aria-expanded', 'true');
  trigger.classList.add('is-open');
  const items = [...menu.querySelectorAll('.select-option:not(:disabled)')];
  const current = items.find(item => item.getAttribute('aria-selected') === 'true') || items[0];
  current?.focus({ preventScroll:true });
  current?.scrollIntoView({ block:'nearest' });
  const choose = index => {
    if (select.selectedIndex !== index) {
      select.selectedIndex = index;
      select.dispatchEvent(new Event('input', { bubbles:true }));
      select.dispatchEvent(new Event('change', { bubbles:true }));
    }
    closeSelectMenu(true);
  };
  menu.addEventListener('click', e => { const item = e.target.closest('.select-option'); if (item && !item.disabled) choose(Number(item.dataset.index)); });
  menu.addEventListener('keydown', e => {
    const at = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); items[(at + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus(); }
    else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); (e.key === 'Home' ? items[0] : items[items.length - 1])?.focus(); }
    else if (e.key === 'Tab') { e.preventDefault(); closeSelectMenu(true); }
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      const key = e.key.toLowerCase();
      const starts = item => item.textContent.toLowerCase().startsWith(key);
      (items.slice(at + 1).find(starts) || items.find(starts))?.focus();
    }
  });
  selectMenuState = { menu, trigger };
}

function closeSelectMenu(refocus = false) {
  if (!selectMenuState) return;
  const { menu, trigger } = selectMenuState;
  selectMenuState = null;
  if (motionOK()) {
    menu.style.pointerEvents = 'none';
    menu.animate(moving({ opacity:1, transform:'none' }, { opacity:0, transform:'translateY(-2px)' }), { duration:120, easing:EASE_UI, fill:'forwards' }).finished.then(() => menu.remove(), () => menu.remove());
  } else menu.remove();
  trigger.setAttribute('aria-expanded', 'false');
  trigger.classList.remove('is-open');
  if (refocus) trigger.focus({ preventScroll:true });
}

// ── Motion ──────────────────────────────────────────────────────────
// Things travel on one curve and arrive on another; direct feedback stays
// quick. Nothing pops: lists move what stayed, bring in what is new and let
// what left fade where it stood. The CSS handles layers (see studio.css, 8).
const EASE_TRAVEL = 'cubic-bezier(.45,0,.1,1)';
const EASE_ARRIVE = 'cubic-bezier(.25,.8,.25,1)';
const EASE_UI = 'cubic-bezier(.3,.75,.1,1)';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
// With Reduce motion on, nothing travels or scales: the same keyframes keep only their fade.
const motionOK = () => !document.hidden && typeof Element.prototype.animate === 'function';
const travelOK = () => motionOK() && !reducedMotion.matches;
const moving = (from, to) => travelOK() ? [from, to] : [{ opacity:from.opacity ?? 1 }, { opacity:to.opacity ?? 1 }];
const nearViewport = r => r.bottom > -160 && r.top < innerHeight + 160 && r.right > -160 && r.left < innerWidth + 160;

// Re-renders a keyed list inside render(), then animates the difference.
function animateList(container, selector, key, render, { stagger = 28, enterFirst = false, onPersist = null } = {}) {
  if (!container || !motionOK()) return render();
  const before = new Map();
  for (const el of container.querySelectorAll(selector)) {
    const id = el.dataset[key], rect = el.getBoundingClientRect();
    if (id && (rect.width || rect.height)) before.set(id, { el, rect });
  }
  const result = render();
  const items = [...container.querySelectorAll(selector)].filter(el => el.dataset[key]);
  const present = new Set(items.map(el => el.dataset[key]));
  const kept = items.some(el => before.has(el.dataset[key]));
  const rects = items.map(el => el.getBoundingClientRect());
  let entering = 0;
  items.forEach((el, i) => {
    const prev = before.get(el.dataset[key]), rect = rects[i];
    if (prev) {
      if (prev.el !== el) onPersist?.(el, prev.el);
      const dx = prev.rect.left - rect.left, dy = prev.rect.top - rect.top;
      if (travelOK() && (Math.abs(dx) > 1 || Math.abs(dy) > 1) && (nearViewport(rect) || nearViewport(prev.rect)))
        el.animate([{ transform:`translate(${dx}px,${dy}px)` }, { transform:'none' }], { duration:320, easing:EASE_TRAVEL });
    } else if ((before.size || enterFirst) && nearViewport(rect)) {
      el.animate(moving({ opacity:0, transform:'translateY(6px) scale(.99)' }, { opacity:1, transform:'none' }),
        { duration:300, easing:EASE_ARRIVE, delay:Math.min(entering++, 6) * stagger, fill:'backwards' });
    }
  });
  // What left fades in its old place, but only when the list changed rather than swapped
  if (kept) {
    const box = container.getBoundingClientRect();
    for (const [id, { el, rect }] of before) {
      if (present.has(id) || el.isConnected || !nearViewport(rect)) continue;
      delete el.dataset[key];
      el.classList.add('is-ghost');
      el.inert = true;
      Object.assign(el.style, {
        left:`${rect.left - box.left - container.clientLeft + container.scrollLeft}px`,
        top:`${rect.top - box.top - container.clientTop + container.scrollTop}px`,
        width:`${rect.width}px`, height:`${rect.height}px`
      });
      container.appendChild(el);
      el.animate(moving({ opacity:1, transform:'none' }, { opacity:0, transform:'scale(.97)' }), { duration:160, easing:'cubic-bezier(.4,0,1,1)', fill:'forwards' })
        .finished.then(() => el.remove(), () => el.remove());
    }
  }
  return result;
}

// Digits roll: the changed ones only, last digit first, unchanged ones still.
function rollText(el, text, from = el._rollValue ?? el.textContent) {
  text = String(text);
  el._rollValue = text;
  clearTimeout(el._rollTimer);
  if (from === text || from.length !== text.length || !travelOK() || !el.isConnected) { el.textContent = text; return; }
  const up = !(Number(text) < Number(from));
  el.replaceChildren(...[...text].map((ch, i) => {
    if (ch === from[i]) return document.createTextNode(ch);
    const slot = document.createElement('span'), out = document.createElement('span'), into = document.createElement('span');
    slot.className = 'roll-slot';
    slot.setAttribute('aria-hidden', 'true');
    out.textContent = from[i];
    into.textContent = ch;
    slot.append(out, into);
    const delay = (text.length - 1 - i) * 40, shift = up ? .36 : -.36;
    out.animate([{ transform:'none', opacity:1 }, { transform:`translateY(${-shift}em)`, opacity:0 }], { duration:200, delay, easing:EASE_UI, fill:'both' });
    into.animate([{ transform:`translateY(${shift}em)`, opacity:0 }, { transform:'none', opacity:1 }], { duration:280, delay, easing:EASE_UI, fill:'both' });
    return slot;
  }));
  el._rollTimer = setTimeout(() => { el.textContent = text; }, 280 + (text.length - 1) * 40 + 40);
}

// A replaced line of text settles in place.
function settleText(el, text) {
  if (el.textContent === text) return;
  el.textContent = text;
  if (motionOK() && el.getClientRects().length)
    el.animate(moving({ opacity:0, transform:'translateY(6px)' }, { opacity:1, transform:'none' }), { duration:240, easing:EASE_ARRIVE });
}

// When an option becomes the selected one, its highlight travels there from
// the option it left, instead of jumping. Nothing runs at rest: a temporary
// thumb covers the move, then the options' own selected style takes over.
const FOLLOW_ROOTS = '.segmented,.help-tabs,.home-sidebar,.frame-desc-tabs';
const FOLLOW_ACTIVE = ':is(.segmented>.btn[aria-pressed=true],.help-tabs>button[aria-selected=true],.home-nav[aria-current=true],.home-folder-link[aria-current=true],.desc-tab[aria-pressed=true])';
function followSelection(root, fromRect) {
  const to = root.querySelector(FOLLOW_ACTIVE);
  const box = root.getBoundingClientRect();
  if (!to || !box.width) return;
  const toRect = to.getBoundingClientRect();
  if (!nearViewport(toRect)) return;
  const line = root.matches('.frame-desc-tabs');
  const place = r => {
    const x = r.left - box.left - root.clientLeft + root.scrollLeft;
    const y = (line ? r.bottom - 1.5 : r.top) - box.top - root.clientTop + root.scrollTop;
    return { transform:`translate(${x}px,${y}px)`, width:`${r.width}px`, height:`${line ? 1.5 : r.height}px` };
  };
  root._follow?.cancel();
  let thumb = root.querySelector(':scope>.follow-thumb');
  if (!thumb) { thumb = document.createElement('span'); thumb.className = 'follow-thumb'; thumb.setAttribute('aria-hidden', 'true'); root.prepend(thumb); }
  root.classList.add('is-following');
  const motion = thumb.animate([place(fromRect), place(toRect)], { duration:220, easing:EASE_UI, fill:'forwards' });
  root._follow = motion;
  // The hand-off to the option's own fill happens in one frame, with no fade
  const done = () => {
    if (root._follow !== motion) return;
    root._follow = null;
    const active = root.querySelector(FOLLOW_ACTIVE);
    if (active) active.style.transition = 'none';
    root.classList.remove('is-following');
    thumb.remove();
    if (active) { active.offsetWidth; active.style.transition = ''; }
  };
  motion.finished.then(done, () => {});
}
function bindFollowSelection() {
  const pending = new Map();
  new MutationObserver(records => {
    if (!travelOK()) return;
    for (const record of records) {
      const el = record.target;
      if (record.oldValue !== 'true' || el.matches(FOLLOW_ACTIVE)) continue;
      const root = el.closest(FOLLOW_ROOTS);
      if (!root || pending.has(root)) continue;
      const thumb = root._follow && root.querySelector(':scope>.follow-thumb');
      pending.set(root, (thumb || el).getBoundingClientRect());
    }
    if (pending.size) requestAnimationFrame(() => { for (const [root, rect] of pending) if (rect.width) followSelection(root, rect); pending.clear(); });
  }).observe(document.body, { subtree:true, attributes:true, attributeOldValue:true, attributeFilter:['aria-pressed','aria-selected','aria-current'] });
}

function bindSelectMenus() {
  document.querySelectorAll('select').forEach(enhanceSelect);
  // Capture on window so Escape closes the menu before any dialog sees it
  window.addEventListener('keydown', e => { if (selectMenuState && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeSelectMenu(true); } }, true);
  document.addEventListener('pointerdown', e => { if (selectMenuState && !selectMenuState.menu.contains(e.target) && !selectMenuState.trigger.contains(e.target)) closeSelectMenu(); }, true);
  document.addEventListener('scroll', e => { if (selectMenuState && !selectMenuState.menu.contains(e.target)) closeSelectMenu(); }, true);
  window.addEventListener('resize', () => closeSelectMenu());
}

initLanguage();
bindProductEvents();
bindEvents();
bindWorkspaceEvents();
bindUpgradeEvents();
bindV12Events();
bindHomeLibraryEvents();
bindSelectMenus();
bindFollowSelection();
// The title field is sized by measuring its text, so measure again once Inter has loaded
document.fonts?.ready.then(() => { if (isEditorOpen()) fitProjectName(); });
showHome().then(() => {
  if (!homeProjects.length) showOnboardingIfNeeded();
}).catch(err => { console.error(err); showToast(tr("Impossible de lire les projets. Autorisez le stockage de ce navigateur.")); });

if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
setTimeout(sweepStoredPreviews, 6000);

