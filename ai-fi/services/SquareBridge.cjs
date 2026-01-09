const fetch = require('node-fetch');
const { v4: uuidv4 } = require('uuid');

/**
 * SquareBridge.cjs
 * 
 * Deep integration bridge for Square API.
 * Enables AI-Fi to autonomously manage the store, monitor sales, and optimize the catalog.
 */
class SquareBridge {
    constructor(config = {}) {
        this.accessToken = process.env.SQUARE_ACCESS_TOKEN || config.accessToken;
        this.environment = process.env.SQUARE_ENVIRONMENT || config.environment || 'production'; // or 'sandbox'

        // Base URL based on environment
        this.baseUrl = this.environment === 'production'
            ? 'https://connect.squareup.com/v2'
            : 'https://connect.squareupsandbox.com/v2';

        this.enabled = !!this.accessToken;
    }

    async initialize() {
        if (!this.enabled) {
            console.warn('⚠️ [SquareBridge] No Access Token found. Bridge disabled.');
            return;
        }

        // Auto-detect primary location
        const locations = await this._request('/locations');
        if (locations.locations && locations.locations.length > 0) {
            // Prefer first active location
            const active = locations.locations.find(l => l.status === 'ACTIVE') || locations.locations[0];
            this.locationId = active.id;
            this.locationName = active.name;
            console.log(`💳 [SquareBridge] Initialized (${this.environment}). Active Store: ${this.locationName} (${this.locationId})`);
        } else {
            console.warn('⚠️ [SquareBridge] Connected but no locations found.');
        }
    }

    /**
     * Generic helper for Square API requests
     */
    async _request(endpoint, method = 'GET', body = null) {
        if (!this.enabled) return { error: 'Square Bridge disabled' };

        try {
            const url = `${this.baseUrl}${endpoint}`;
            const headers = {
                'Square-Version': '2025-01-23', // Use recent version
                'Authorization': `Bearer ${this.accessToken}`,
                'Content-Type': 'application/json'
            };

            const options = {
                method,
                headers,
                body: body ? JSON.stringify(body) : undefined
            };

            const response = await fetch(url, options);

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Square API Error (${response.status}): ${errorText}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`[SquareBridge] Request failed: ${endpoint}`, error.message);
            return { error: error.message };
        }
    }

    // --- CATALOG & INVENTORY ---

    /**
     * List all items in the catalog.
     */
    async getCatalog(types = 'ITEM') {
        // endpoint: /catalog/list
        return await this._request(`/catalog/list?types=${types}`, 'GET');
    }

    /**
     * Get inventory counts for catalog objects.
     */
    async getInventory(catalogObjectIds) {
        if (!Array.isArray(catalogObjectIds)) catalogObjectIds = [catalogObjectIds];

        // endpoint: /inventory/batch-retrieve-counts
        return await this._request('/inventory/batch-retrieve-counts', 'POST', {
            catalog_object_ids: catalogObjectIds,
            location_ids: [this.locationId]
        });
    }

    /**
     * Update an item's details (e.g. description, price).
     * Requires the current version of the object to avoid conflicts.
     */
    async updateItem(itemObject) {
        // endpoint: /catalog/object
        return await this._request('/catalog/object', 'POST', {
            idempotency_key: uuidv4(),
            object: itemObject
        });
    }

    // --- ORDERS & SALES ---

    /**
     * Search orders to detect sales signals.
     */
    async searchOrders(limit = 10) {
        if (!this.locationId) return { error: 'No Location ID detected' };

        // endpoint: /orders/search
        return await this._request('/orders/search', 'POST', {
            location_ids: [this.locationId],
            limit: limit,
            return_entries: false,
            query: {
                sort: {
                    sort_field: 'CREATED_AT',
                    sort_order: 'DESC'
                }
            }
        });
    }

    // --- CUSTOMERS ---

    async listCustomers(limit = 10) {
        return await this._request(`/customers?limit=${limit}`, 'GET');
    }

    async searchCustomers(query) {
        // endpoint: /customers/search
        return await this._request('/customers/search', 'POST', {
            limit: 10,
            query: query
        });
    }

    async addGroupToCustomer(customerId, groupId) {
        // endpoint: /customers/{id}/groups/{groupId}
        return await this._request(`/customers/${customerId}/groups/${groupId}`, 'PUT');
    }

    // --- LOYALTY (Karma) ---

    async adjustLoyaltyPoints(accountId, points, reason = 'AI-Fi Bonus') {
        const idempotencyKey = uuidv4();
        return await this._request(`/loyalty/accounts/${accountId}/adjust`, 'POST', {
            idempotency_key: idempotencyKey,
            adjust_points: {
                points: points,
                reason: reason
            }
        });
    }

    // --- IMAGES & ASSETS ---

    /**
     * Upload an image to Square Catalog.
     * @param {string} temporaryId - e.g. "#MyImage"
     * @param {Buffer} imageBuffer - Buffer of the image
     * @param {string} fileName - e.g. "image.png"
     * @param {string} caption
     */
    async createCatalogImage(temporaryId, imageBuffer, fileName, caption) {
        if (!this.enabled) return { error: 'Disabled' };

        try {
            const FormData = require('form-data');
            const form = new FormData();

            const requestBody = {
                idempotency_key: uuidv4(),
                image: {
                    type: 'IMAGE',
                    id: temporaryId,
                    image_data: {
                        caption: caption || 'AI Generated Image'
                    }
                }
            };

            form.append('request', JSON.stringify(requestBody));
            form.append('image_file', imageBuffer, { filename: fileName, contentType: 'image/png' });

            // Need to manually fetch because _request helper assumes JSON
            const url = `${this.baseUrl}/catalog/images`;
            const headers = {
                'Square-Version': '2025-01-23',
                'Authorization': `Bearer ${this.accessToken}`,
                ...form.getHeaders()
            };

            const response = await fetch(url, {
                method: 'POST',
                headers: headers,
                body: form
            });

            if (!response.ok) {
                const txt = await response.text();
                throw new Error(`Image Upload Failed: ${txt}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`[SquareBridge] Image Upload Error:`, error.message);
            return { error: error.message };
        }
    }

    /**
     * Create or Update an item (Upsert).
     * @param {Object} itemObject - Full Square Item Object
     */
    async upsertItem(itemObject) {
        // endpoint: /catalog/object
        return await this._request('/catalog/object', 'POST', {
            idempotency_key: uuidv4(),
            object: itemObject
        });
    }

    // Alias for backward compatibility / clarity
    async updateItem(itemObject) { return this.upsertItem(itemObject); }
    async createItem(itemObject) { return this.upsertItem(itemObject); }

    // --- CATALOG (Discounts / Pricing Rules) ---

    /**
     * Create a discount rule (e.g. "Flash Sale").
     * @param {string} name - Discount name
     * @param {string} percentage - e.g. "10.5" for 10.5%
     */
    async createDiscount(name, percentage) {
        const idempotencyKey = uuidv4();
        const object = {
            type: 'DISCOUNT',
            id: `#${name.replace(/\s+/g, '_')}_${Date.now()}`,
            discount_data: {
                name: name,
                percentage: String(percentage), // Must be string
                pricing_rule_id: undefined // Global if undefined? need to check docs, usually manual assignment
            }
        };

        return await this._request('/catalog/object', 'POST', {
            idempotency_key: idempotencyKey,
            object: object
        });
    }

    async deleteCatalogObject(objectId) {
        return await this._request(`/catalog/object/${objectId}`, 'DELETE');
    }
    // --- CATEGORIES (Store Layout) ---

    async createCategory(name) {
        const idempotencyKey = uuidv4();
        const object = {
            type: 'CATEGORY',
            id: `#CAT_${name.replace(/\s+/g, '_')}`,
            category_data: {
                name: name
            }
        };
        return await this.upsertItem(object);
    }

    async deleteCategory(categoryId) {
        return await this.deleteCatalogObject(categoryId);
    }

    /**
     * Add an item to a category.
     * Note: Square items can be in multiple categories via `category_id` (deprecated main) or `category_ids` array.
     */
    async addItemToCategory(item, categoryId) {
        // Need to update the item object
        const newCategoryIds = item.item_data.category_ids || [];
        if (!newCategoryIds.includes(categoryId)) {
            newCategoryIds.push(categoryId);
        }

        const updatePayload = {
            ...item,
            item_data: {
                ...item.item_data,
                category_ids: newCategoryIds
            }
        };
        return await this.upsertItem(updatePayload);
    }
    // --- CUSTOMERS (CRM) ---

    async searchCustomers(email) {
        // endpoint: /customers/search
        return await this._request('/customers/search', 'POST', {
            query: {
                filter: {
                    email_address: {
                        exact: email
                    }
                }
            }
        });
    }

    async createCustomer(email, givenName, familyName, note) {
        // endpoint: /customers
        return await this._request('/customers', 'POST', {
            idempotency_key: uuidv4(),
            email_address: email,
            given_name: givenName,
            family_name: familyName,
            note: note
        });
    }

    // --- ORDERS (Fulfillment) ---

    async searchOrders(limit = 10) {
        // endpoint: /orders/search
        return await this._request('/orders/search', 'POST', {
            location_ids: [this.locationId],
            limit: limit,
            query: {
                sort: {
                    sort_field: 'CREATED_AT',
                    sort_order: 'DESC'
                }
            }
        });
    }

    async updateOrder(orderId, fieldsToUpdate, version) {
        // endpoint: /orders/{order_id}
        // Note: For modifying line items or fulfillment state.
        return await this._request(`/orders/${orderId}`, 'PUT', {
            idempotency_key: uuidv4(),
            order: {
                version: version, // Required for updates
                ...fieldsToUpdate
            }
        });
    }

    // --- SITES & SNIPPETS (Web Dominion) ---

    async listSites() {
        // endpoint: /sites
        return await this._request('/sites', 'GET');
    }

    async upsertSnippet(siteId, content) {
        // endpoint: /sites/{site_id}/snippets
        console.log(`      [SquareBridge] Injecting snippet to Site ${siteId}...`);

        // 1. Check for existing snippet to replace/update (Simulated logic, simplistic replace)
        // usage: POST /sites/{site_id}/snippets
        return await this._request(`/sites/${siteId}/snippets`, 'POST', {
            snippet: {
                content: content
            }
        });
    }
}

// Export singleton
module.exports = new SquareBridge();
