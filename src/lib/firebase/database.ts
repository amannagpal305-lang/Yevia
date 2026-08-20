import {
  getDatabase,
  ref,
  set,
  push,
  get,
  update,
  remove,
  onValue,
  Unsubscribe,
  DatabaseReference,
  DataSnapshot,
} from 'firebase/database';
import { realtimeDb, getActiveFirebaseConfig, firebaseAuth } from './config';
import {
  UserProfile,
  ServiceRequest,
  ServiceItem,
  OrderItem,
  ReviewRecord,
} from './types';

export {
  getDatabase,
  ref,
  set,
  push,
  get,
  update,
  remove,
  onValue,
};

async function getAuthQueryParam(): Promise<string> {
  try {
    if (firebaseAuth.currentUser) {
      const token = await firebaseAuth.currentUser.getIdToken(false);
      if (token) return `?auth=${encodeURIComponent(token)}`;
    }
  } catch (e) {}
  return '';
}

async function directRestWrite(path: string, data: any): Promise<boolean> {
  try {
    const config = getActiveFirebaseConfig();
    if (!config.databaseURL) return false;
    const cleanDbUrl = config.databaseURL.replace(/\/+$/, '');
    const authQuery = await getAuthQueryParam();
    const url = `${cleanDbUrl}/${path}.json${authQuery}`;
    
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.ok;
  } catch (err: any) {
    return false;
  }
}

async function directRestRead(path: string): Promise<any> {
  try {
    const config = getActiveFirebaseConfig();
    if (!config.databaseURL) return null;
    const cleanDbUrl = config.databaseURL.replace(/\/+$/, '');
    const authQuery = await getAuthQueryParam();
    const url = `${cleanDbUrl}/${path}.json${authQuery}`;
    
    const res = await fetch(url);
    if (!res.ok) return null;
    return await res.json();
  } catch (err: any) {
    return null;
  }
}

const LOCAL_DB_KEY = 'yevia_rtdb_mirror';

function getLocalStore(collection: string): Record<string, any> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(`${LOCAL_DB_KEY}_${collection}`);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function setLocalStore(collection: string, data: Record<string, any>): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(`${LOCAL_DB_KEY}_${collection}`, JSON.stringify(data));
  } catch (e) {}
}

function withTimeout<T>(promise: Promise<T>, ms = 2000, fallbackVal?: any): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (fallbackVal !== undefined) {
        resolve(fallbackVal);
      } else {
        reject(new Error(`Operation timed out after ${ms}ms`));
      }
    }, ms);
    promise
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

function getActiveUserId(): string {
  if (firebaseAuth.currentUser) {
    return firebaseAuth.currentUser.uid;
  }
  if (typeof window !== 'undefined') {
    try {
      const auth = localStorage.getItem('yevia_auth_session');
      if (auth) {
        const parsed = JSON.parse(auth);
        if (parsed.id) return parsed.id;
      }
    } catch (e) {}
  }
  return `user-${Date.now()}`;
}

/* ==========================================================================
   1. USER PROFILE FUNCTIONS (/users/{uid})
   ========================================================================== */

export async function createUserProfile(
  profileData: Partial<UserProfile>,
  uid?: string
): Promise<{ success: boolean; profile: UserProfile }> {
  const targetUid = uid || profileData.uid || getActiveUserId();
  const now = Date.now();

  const profile: UserProfile = {
    uid: targetUid,
    name: profileData.name || 'Alex Morgan',
    email: profileData.email || 'alex.morgan@yevia.com',
    phone: profileData.phone || '',
    profileImage: profileData.profileImage || '',
    role: profileData.role || 'CUSTOMER',
    createdAt: profileData.createdAt || now,
    updatedAt: now,
  };

  const localUsers = getLocalStore('users');
  localUsers[targetUid] = profile;
  setLocalStore('users', localUsers);

  await directRestWrite(`users/${targetUid}`, profile);

  try {
    const userRef = ref(realtimeDb, `users/${targetUid}`);
    await withTimeout(set(userRef, profile), 2000, true);
  } catch (error: any) {
    console.warn('Firebase set user notice:', error?.message);
  }

  return { success: true, profile };
}

export async function getUserProfile(uid?: string): Promise<UserProfile | null> {
  const targetUid = uid || getActiveUserId();

  const remote = await directRestRead(`users/${targetUid}`);
  if (remote) {
    const localUsers = getLocalStore('users');
    localUsers[targetUid] = remote;
    setLocalStore('users', localUsers);
    return remote as UserProfile;
  }

  try {
    const userRef = ref(realtimeDb, `users/${targetUid}`);
    const snapshot = await withTimeout(get(userRef), 2000, null as any);
    if (snapshot && snapshot.exists && snapshot.exists()) {
      const data = snapshot.val() as UserProfile;
      const localUsers = getLocalStore('users');
      localUsers[targetUid] = data;
      setLocalStore('users', localUsers);
      return data;
    }
  } catch (error: any) {
    console.warn('Firebase get user notice:', error?.message);
  }

  const localUsers = getLocalStore('users');
  if (localUsers[targetUid]) {
    return localUsers[targetUid] as UserProfile;
  }

  return null;
}

export async function updateUserProfile(
  updates: Partial<Omit<UserProfile, 'uid' | 'createdAt'>>,
  uid?: string
): Promise<{ success: boolean }> {
  const targetUid = uid || getActiveUserId();
  const payload = {
    ...updates,
    updatedAt: Date.now(),
  };

  const localUsers = getLocalStore('users');
  if (localUsers[targetUid]) {
    localUsers[targetUid] = { ...localUsers[targetUid], ...payload };
    setLocalStore('users', localUsers);
  }

  await directRestWrite(`users/${targetUid}`, { ...localUsers[targetUid], ...payload });

  try {
    const userRef = ref(realtimeDb, `users/${targetUid}`);
    await withTimeout(update(userRef, payload), 2000, true);
  } catch (error: any) {
    console.warn('Firebase update user notice:', error?.message);
  }

  return { success: true };
}

export async function deleteUserProfile(uid?: string): Promise<{ success: boolean }> {
  const targetUid = uid || getActiveUserId();

  const localUsers = getLocalStore('users');
  delete localUsers[targetUid];
  setLocalStore('users', localUsers);

  try {
    const config = getActiveFirebaseConfig();
    const cleanDbUrl = config.databaseURL.replace(/\/+$/, '');
    const authQuery = await getAuthQueryParam();
    const url = `${cleanDbUrl}/users/${targetUid}.json${authQuery}`;
    await fetch(url, { method: 'DELETE' });
  } catch (e) {}

  try {
    const userRef = ref(realtimeDb, `users/${targetUid}`);
    await withTimeout(remove(userRef), 2000, true);
  } catch (error: any) {
    console.warn('Firebase remove user notice:', error?.message);
  }

  return { success: true };
}

/* ==========================================================================
   2. SERVICE REQUEST FUNCTIONS (/serviceRequests/{requestId})
   ========================================================================== */

export async function createServiceRequest(
  requestData: Omit<ServiceRequest, 'requestId' | 'createdAt' | 'updatedAt'>,
  customRequestId?: string
): Promise<{ success: boolean; requestId: string; request: ServiceRequest }> {
  const requestId = customRequestId || `req-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const now = Date.now();

  const request: ServiceRequest = {
    requestId,
    userId: requestData.userId || getActiveUserId(),
    service: requestData.service,
    title: requestData.title,
    description: requestData.description,
    location: requestData.location,
    latitude: requestData.latitude,
    longitude: requestData.longitude,
    images: requestData.images || [],
    status: requestData.status || 'PENDING',
    assignedProviderId: requestData.assignedProviderId || null,
    createdAt: now,
    updatedAt: now,
  };

  const localReqs = getLocalStore('serviceRequests');
  localReqs[requestId] = request;
  setLocalStore('serviceRequests', localReqs);

  await directRestWrite(`serviceRequests/${requestId}`, request);

  try {
    const newRequestRef = ref(realtimeDb, `serviceRequests/${requestId}`);
    await withTimeout(set(newRequestRef, request), 2000, true);
  } catch (error: any) {
    console.warn('Firebase set request notice:', error?.message);
  }

  return { success: true, requestId, request };
}

export async function getServiceRequest(requestId: string): Promise<ServiceRequest | null> {
  const remote = await directRestRead(`serviceRequests/${requestId}`);
  if (remote) {
    const localReqs = getLocalStore('serviceRequests');
    localReqs[requestId] = remote;
    setLocalStore('serviceRequests', localReqs);
    return remote as ServiceRequest;
  }

  try {
    const reqRef = ref(realtimeDb, `serviceRequests/${requestId}`);
    const snapshot = await withTimeout(get(reqRef), 2000, null as any);
    if (snapshot && snapshot.exists && snapshot.exists()) {
      return snapshot.val() as ServiceRequest;
    }
  } catch (error: any) {
    console.warn('Firebase get request notice:', error?.message);
  }

  const localReqs = getLocalStore('serviceRequests');
  return localReqs[requestId] || null;
}

export async function getUserServiceRequests(userId?: string): Promise<ServiceRequest[]> {
  const targetUserId = userId || getActiveUserId();

  const remote = await directRestRead('serviceRequests');
  if (remote && typeof remote === 'object') {
    return Object.values(remote).filter((r: any) => r && r.userId === targetUserId) as ServiceRequest[];
  }

  const localReqs = getLocalStore('serviceRequests');
  return Object.values(localReqs).filter((r: any) => r && r.userId === targetUserId);
}

export async function updateServiceRequestStatus(
  requestId: string,
  status: ServiceRequest['status'],
  assignedProviderId?: string
): Promise<{ success: boolean }> {
  const payload: Partial<ServiceRequest> = {
    status,
    updatedAt: Date.now(),
    ...(assignedProviderId ? { assignedProviderId } : {}),
  };

  const localReqs = getLocalStore('serviceRequests');
  if (localReqs[requestId]) {
    localReqs[requestId] = { ...localReqs[requestId], ...payload };
    setLocalStore('serviceRequests', localReqs);
  }

  await directRestWrite(`serviceRequests/${requestId}`, { ...localReqs[requestId], ...payload });

  try {
    const requestRef = ref(realtimeDb, `serviceRequests/${requestId}`);
    await withTimeout(update(requestRef, payload), 2000, true);
  } catch (error: any) {
    console.warn('Firebase update request notice:', error?.message);
  }

  return { success: true };
}

export function listenToServiceRequest(
  requestId: string,
  callback: (request: ServiceRequest | null) => void
): Unsubscribe {
  try {
    const requestRef = ref(realtimeDb, `serviceRequests/${requestId}`);
    return onValue(
      requestRef,
      (snapshot: DataSnapshot) => {
        if (snapshot.exists()) {
          callback(snapshot.val() as ServiceRequest);
        } else {
          callback(null);
        }
      },
      (error) => {
        console.warn('Realtime listener fallback notice:', error.message);
        getServiceRequest(requestId).then(callback);
      }
    );
  } catch (e) {
    getServiceRequest(requestId).then(callback);
    return () => {};
  }
}

/* ==========================================================================
   3. SERVICES CATALOG FUNCTIONS (/services/{serviceId})
   ========================================================================== */

export async function createOrUpdateService(
  serviceData: ServiceItem
): Promise<{ success: boolean; serviceId: string }> {
  const serviceId = serviceData.serviceId;
  const now = Date.now();

  const service: ServiceItem = {
    ...serviceData,
    createdAt: serviceData.createdAt || now,
    updatedAt: now,
  };

  const localServices = getLocalStore('services');
  localServices[serviceId] = service;
  setLocalStore('services', localServices);

  await directRestWrite(`services/${serviceId}`, service);

  try {
    const serviceRef = ref(realtimeDb, `services/${serviceId}`);
    await withTimeout(set(serviceRef, service), 2000, true);
  } catch (error: any) {
    console.warn('Firebase set service notice:', error?.message);
  }

  return { success: true, serviceId };
}

export async function getServiceById(serviceId: string): Promise<ServiceItem | null> {
  const remote = await directRestRead(`services/${serviceId}`);
  if (remote) return remote as ServiceItem;

  const localServices = getLocalStore('services');
  return localServices[serviceId] || null;
}

export async function getAllServices(): Promise<ServiceItem[]> {
  const remote = await directRestRead('services');
  if (remote && typeof remote === 'object') {
    return Object.values(remote) as ServiceItem[];
  }
  const localServices = getLocalStore('services');
  return Object.values(localServices);
}

/* ==========================================================================
   4. ORDERS FUNCTIONS (/orders/{orderId})
   ========================================================================== */

export async function createOrder(
  orderData: Omit<OrderItem, 'orderId' | 'createdAt' | 'updatedAt'>,
  customOrderId?: string
): Promise<{ success: boolean; orderId: string; order: OrderItem }> {
  const orderId = customOrderId || `ord-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const now = Date.now();

  const order: OrderItem = {
    orderId,
    userId: orderData.userId || getActiveUserId(),
    serviceId: orderData.serviceId,
    providerId: orderData.providerId,
    amount: orderData.amount,
    location: orderData.location,
    status: orderData.status || 'PLACED',
    paymentStatus: orderData.paymentStatus || 'PAID',
    createdAt: now,
    updatedAt: now,
  };

  const localOrders = getLocalStore('orders');
  localOrders[orderId] = order;
  setLocalStore('orders', localOrders);

  await directRestWrite(`orders/${orderId}`, order);

  try {
    const orderRef = ref(realtimeDb, `orders/${orderId}`);
    await withTimeout(set(orderRef, order), 2000, true);
  } catch (error: any) {
    console.warn('Firebase set order notice:', error?.message);
  }

  return { success: true, orderId, order };
}

export async function getOrderById(orderId: string): Promise<OrderItem | null> {
  const remote = await directRestRead(`orders/${orderId}`);
  if (remote) return remote as OrderItem;

  const localOrders = getLocalStore('orders');
  return localOrders[orderId] || null;
}

export async function getUserOrders(userId?: string): Promise<OrderItem[]> {
  const targetUserId = userId || getActiveUserId();
  const remote = await directRestRead('orders');
  if (remote && typeof remote === 'object') {
    return Object.values(remote).filter((o: any) => o && o.userId === targetUserId) as OrderItem[];
  }
  const localOrders = getLocalStore('orders');
  return Object.values(localOrders).filter((o: any) => o && o.userId === targetUserId);
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderItem['status'],
  paymentStatus?: OrderItem['paymentStatus']
): Promise<{ success: boolean }> {
  const payload: Partial<OrderItem> = {
    status,
    updatedAt: Date.now(),
    ...(paymentStatus ? { paymentStatus } : {}),
  };

  const localOrders = getLocalStore('orders');
  if (localOrders[orderId]) {
    localOrders[orderId] = { ...localOrders[orderId], ...payload };
    setLocalStore('orders', localOrders);
  }

  await directRestWrite(`orders/${orderId}`, { ...localOrders[orderId], ...payload });

  try {
    const orderRef = ref(realtimeDb, `orders/${orderId}`);
    await withTimeout(update(orderRef, payload), 2000, true);
  } catch (error: any) {
    console.warn('Firebase update order notice:', error?.message);
  }

  return { success: true };
}

/* ==========================================================================
   5. REVIEWS FUNCTIONS (/reviews/{reviewId})
   ========================================================================== */

export async function addReview(
  reviewData: Omit<ReviewRecord, 'reviewId' | 'createdAt'>,
  customReviewId?: string
): Promise<{ success: boolean; reviewId: string; review: ReviewRecord }> {
  const reviewId = customReviewId || `rev-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const now = Date.now();

  const review: ReviewRecord = {
    reviewId,
    userId: reviewData.userId || getActiveUserId(),
    targetId: reviewData.targetId,
    rating: reviewData.rating,
    comment: reviewData.comment,
    createdAt: now,
  };

  const localReviews = getLocalStore('reviews');
  localReviews[reviewId] = review;
  setLocalStore('reviews', localReviews);

  await directRestWrite(`reviews/${reviewId}`, review);

  try {
    const reviewRef = ref(realtimeDb, `reviews/${reviewId}`);
    await withTimeout(set(reviewRef, review), 2000, true);
  } catch (error: any) {
    console.warn('Firebase set review notice:', error?.message);
  }

  return { success: true, reviewId, review };
}

export async function getReviewsForTarget(targetId: string): Promise<ReviewRecord[]> {
  const remote = await directRestRead('reviews');
  if (remote && typeof remote === 'object') {
    return Object.values(remote).filter((r: any) => r && r.targetId === targetId) as ReviewRecord[];
  }
  const localReviews = getLocalStore('reviews');
  return Object.values(localReviews).filter((r: any) => r && r.targetId === targetId);
}
