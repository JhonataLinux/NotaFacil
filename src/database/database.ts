import * as SQLite from 'expo-sqlite';
export type Product = {
  id: number; name: string; store: string; price: number; purchase_date: string;
  warranty_months: number; attachment_uri: string|null; attachment_name: string|null;
  attachment_mime: string|null; notes: string; created_at: string;
};
export type ProductInput = Pick<Product,'name'|'store'|'price'|'purchase_date'|'warranty_months'|'attachment_uri'|'attachment_name'|'attachment_mime'|'notes'>;
const dbPromise = SQLite.openDatabaseAsync('notafacil.db');
export async function initDB() {
  const db = await dbPromise;
  await db.execAsync(`PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL, store TEXT NOT NULL, price REAL NOT NULL DEFAULT 0,
      purchase_date TEXT NOT NULL, warranty_months INTEGER NOT NULL DEFAULT 0,
      attachment_uri TEXT, attachment_name TEXT, attachment_mime TEXT,
      notes TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );`);
}
export async function getProducts(): Promise<Product[]> {
  const db = await dbPromise;
  return db.getAllAsync<Product>('SELECT * FROM products ORDER BY id DESC');
}
export async function getProduct(id: number): Promise<Product|null> {
  const db = await dbPromise;
  return db.getFirstAsync<Product>('SELECT * FROM products WHERE id = ?',id);
}
export async function addProduct(p: ProductInput): Promise<number> {
  const db = await dbPromise;
  const result = await db.runAsync(`INSERT INTO products
    (name,store,price,purchase_date,warranty_months,attachment_uri,attachment_name,attachment_mime,notes)
    VALUES (?,?,?,?,?,?,?,?,?)`,p.name,p.store,p.price,p.purchase_date,p.warranty_months,p.attachment_uri,p.attachment_name,p.attachment_mime,p.notes);
  return result.lastInsertRowId;
}
export async function updateProduct(id:number,p:ProductInput) {
  const db=await dbPromise;
  await db.runAsync(`UPDATE products SET name=?,store=?,price=?,purchase_date=?,warranty_months=?,attachment_uri=?,attachment_name=?,attachment_mime=?,notes=? WHERE id=?`,p.name,p.store,p.price,p.purchase_date,p.warranty_months,p.attachment_uri,p.attachment_name,p.attachment_mime,p.notes,id);
}
export async function deleteProduct(id:number) {
  const db=await dbPromise; await db.runAsync('DELETE FROM products WHERE id=?',id);
}
