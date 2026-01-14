/**
 * Script de migration One-off pour nettoyer les URLs en base de données.
 * Objectif : Remplacer "http://localhost:5000/uploads/..." par "/uploads/..."
 * Cela permet de rendre la base de données portable (Prod vs Dev).
 */

const db = require('../db');

async function migrate() {
    console.log('Démarrage de la migration des URLs...');

    try {
        // 1. Table IMAGES
        console.log('--- Traitement de la table IMAGES ---');
        const [images] = await db.query('SELECT image_id, image_url FROM images');
        
        for (const img of images) {
            if (img.image_url && img.image_url.startsWith('http')) {
                const parts = img.image_url.split('/uploads/');
                if (parts.length > 1) {
                    const newUrl = '/uploads/' + parts[1];
                    console.log(`Migration Image ID ${img.image_id}: ${img.image_url} -> ${newUrl}`);
                    
                    await db.query('UPDATE images SET image_url = ? WHERE image_id = ?', [newUrl, img.image_id]);
                }
            }
        }

        // 2. Table AG_REPORTS
        console.log('--- Traitement de la table AG_REPORTS ---');
        const [reports] = await db.query('SELECT report_id, file_url FROM ag_reports');

        for (const report of reports) {
             if (report.file_url && report.file_url.startsWith('http')) {
                const parts = report.file_url.split('/uploads/');
                if (parts.length > 1) {
                    const newUrl = '/uploads/' + parts[1];
                     console.log(`Migration Report ID ${report.report_id}: ${report.file_url} -> ${newUrl}`);
                    await db.query('UPDATE ag_reports SET file_url = ? WHERE report_id = ?', [newUrl, report.report_id]);
                }
            }
        }

        console.log('Migration terminée avec succès !');

    } catch (error) {
        console.error('Erreur durant la migration:', error);
    } finally {
        process.exit();
    }
}

migrate();
