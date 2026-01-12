import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('little_lemon.db');

export function createTable() {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          'create table if not exists menuitems (id integer primary key not null, name text, price text, description text, image text, category text);'
        );
      },
      (error) => { // Error callback
          console.error("Error creating table: ", error);
          reject(error);
      },
      () => { // Success callback
        resolve();
      }
    );
  });
}

export function getMenuItems() {
  return new Promise((resolve) => {
    db.transaction((tx) => {
      tx.executeSql('select * from menuitems', [], (_, { rows }) => {
        resolve(rows._array);
      });
    });
  });
}

export function saveMenuItems(menuItems) {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        // Insert each item
        menuItems.forEach((item) => {
            tx.executeSql(
                'insert into menuitems (name, price, description, image, category) values (?, ?, ?, ?, ?)',
                [item.name, item.price, item.description, item.image, item.category]
            );
        });
      },
      (error) => {
          console.error("Error saving items: ", error);
          reject(error);
      },
      resolve
    );
  });
}

export function filterByQueryAndCategories(query, activeCategories) {
  return new Promise((resolve, reject) => {

    // If no categories selected, return all
    // If categories selected, filter by them
    // AND filter by query (name)

    let sql = 'select * from menuitems where name like ?';
    let params = [`%${query}%`];

    if (activeCategories.length > 0) {
        const placeholders = activeCategories.map(() => '?').join(',');
        sql += ` AND category IN (${placeholders})`;
        params = [...params, ...activeCategories];
    }

    db.transaction((tx) => {
      tx.executeSql(sql, params, (_, { rows }) => {
        resolve(rows._array);
      },
      (_, error) => {
          console.error("Error filtering: ", error);
          reject(error);
      });
    });
  });
}
