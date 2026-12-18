/**
 * Firestore Security Rules — Dirty Dozen Test Suite
 * Run against the Firebase Emulator Suite with @firebase/rules-unit-testing when verifying locally.
 */
import fs from 'node:fs';
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} from '@firebase/rules-unit-testing';
import { doc, getDoc, getDocs, setDoc, deleteDoc, collection, serverTimestamp } from 'firebase/firestore';

const PROJECT_ID = 'sbc-converge-rules-test';

async function run() {
  const testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules: fs.readFileSync('firestore.rules', 'utf8'),
    },
  });

  try {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      const db = ctx.firestore();
      await setDoc(doc(db, 'admins', 'editor-uid'), {
        email: 'editor@sbcconverge.org',
        displayName: 'Media Editor',
        role: 'editor',
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      await setDoc(doc(db, 'prayerRequests', 'req1'), {
        fullName: 'Member',
        email: 'member@example.com',
        message: 'Private prayer need',
        status: 'new',
        adminNotes: '',
        emailNotified: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      await setDoc(doc(db, 'announcements', 'draft1'), {
        title: 'Draft Notice',
        category: 'Church News',
        caption: 'Unpublished announcement draft.',
        scriptureRef: '',
        scriptureText: '',
        dateLabel: 'December 2026',
        monthGroup: 'DECEMBER ANNOUNCEMENTS',
        publishedDate: '2026-12-18',
        facebookUrl: '',
        imageUrl: '',
        published: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });

    const anon = testEnv.unauthenticatedContext().firestore();
    const editor = testEnv.authenticatedContext('editor-uid', { email: 'editor@sbcconverge.org', email_verified: true }).firestore();
    const spoofed = testEnv.authenticatedContext('spoof-uid', { email: 'racmanfiles1@gmail.com', email_verified: false }).firestore();
    const regular = testEnv.authenticatedContext('user-uid', { email: 'visitor@example.com', email_verified: true }).firestore();

    // 1. Unauthenticated read of prayer request
    await assertFails(getDoc(doc(anon, 'prayerRequests', 'req1')));
    // 2. Editor listing confidential prayer requests
    await assertFails(getDocs(collection(editor, 'prayerRequests')));
    // 3. Shadow field on prayer request create
    await assertFails(setDoc(doc(anon, 'prayerRequests', 'req2'), {
      fullName: '', email: '', message: 'Pray for me', status: 'new', adminNotes: '', emailNotified: false, isAdmin: true,
      createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
    }));
    // 4. Status spoofing on prayer request create
    await assertFails(setDoc(doc(anon, 'prayerRequests', 'req3'), {
      fullName: '', email: '', message: 'Pray for me', status: 'prayed', adminNotes: '', emailNotified: false,
      createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
    }));
    // 5. Client-supplied timestamp spoofing
    await assertFails(setDoc(doc(anon, 'prayerRequests', 'req4'), {
      fullName: '', email: '', message: 'Pray for me', status: 'new', adminNotes: '', emailNotified: false,
      createdAt: '2020-01-01', updatedAt: '2020-01-01',
    }));
    // 6. Oversized message
    await assertFails(setDoc(doc(anon, 'prayerRequests', 'req5'), {
      fullName: '', email: '', message: 'x'.repeat(5000), status: 'new', adminNotes: '', emailNotified: false,
      createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
    }));
    // 7. Unverified bootstrap admin spoofing
    await assertFails(setDoc(doc(spoofed, 'settings', 'site'), { churchName: 'Hacked' }));
    // 8. Self-assigned admin role
    await assertFails(setDoc(doc(regular, 'admins', 'user-uid'), {
      email: 'visitor@example.com', displayName: 'Visitor', role: 'super_admin',
      createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
    }));
    // 9. Public read of unpublished announcement
    await assertFails(getDoc(doc(anon, 'announcements', 'draft1')));
    // 10. Unauthenticated delete of sermon
    await assertFails(deleteDoc(doc(anon, 'sermons', 's1')));
    // 11. Oversized document ID
    await assertFails(setDoc(doc(anon, 'prayerRequests', 'a'.repeat(200)), {
      fullName: '', email: '', message: 'Pray for me', status: 'new', adminNotes: '', emailNotified: false,
      createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
    }));
    // 12. Valid public prayer request succeeds
    await assertSucceeds(setDoc(doc(anon, 'prayerRequests', 'req-valid-1'), {
      fullName: '', email: '', message: 'Please pray for our family.', status: 'new', adminNotes: '', emailNotified: false,
      createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
    }));

    console.log('All Dirty Dozen security assertions passed.');
  } finally {
    await testEnv.cleanup();
  }
}

void run();
