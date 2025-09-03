# 📝 NestJS In-Memory Todo API

<p align="center">
  <a href="https://nestjs.com/" target="_blank">
    <img src="https://nestjs.com/img/logo_text.svg" alt="NestJS Logo" width="150" />
  </a>
</p>

## 📋 Deskripsi Proyek

Ini adalah implementasi **RESTful API** sederhana untuk mengelola daftar tugas (Todo List) yang dibuat menggunakan **NestJS**. Proyek ini dirancang khusus untuk memenuhi tugas sekolah, di mana data tidak disimpan dalam database, melainkan di dalam sebuah array yang ada di memori. Tujuannya adalah untuk mendalami konsep **Routing** dan **CRUD (Create, Read, Update, Delete)** di NestJS, serta mempraktikkannya menggunakan Postman.

---

## 👤 Identitas Siswa

- **Nama:** Muhammad Alfareza Hans Purnomo
- **Kelas:** XI RPL 1
- **Presensi:** 30

---

## ✨ Fitur dan Endpoint

API ini menyediakan lima endpoint utama untuk mengelola data todo. Semua data todo memiliki struktur sebagai berikut:

```json
{
  "id": number,
  "title": string,
  "status": "pending" | "done"
}
````

Berikut adalah daftar endpoint yang tersedia:

| Metode | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| **`GET`** | `/todos` | Mengambil semua daftar todo. |
| **`GET`** | `/todos/:id` | Mengambil satu todo berdasarkan ID. |
| **`POST`** | `/todos` | Menambahkan todo baru ke dalam daftar. |
| **`PUT`** | `/todos/:id` | Mengupdate todo yang sudah ada berdasarkan ID. |
| **`DELETE`** | `/todos/:id` | Menghapus todo dari daftar berdasarkan ID. |

-----

## 🛠️ Cara Menjalankan Proyek

1.  **Clone repositori ini:**

    ```bash
    git clone [https://github.com/Alfareza-dev/Todo-list-nestjs.git]
    ```

2.  **Masuk ke direktori proyek:**

    ```bash
    cd [Todo-list-nestjs]
    ```

3.  **Instal semua dependensi:**

    ```bash
    npm install
    ```

4.  **Jalankan aplikasi dalam mode pengembangan:**

    ```bash
    npm run start:dev
    ```

    API akan berjalan secara default di `http://localhost:3000`.

-----

## 📷 Dokumentasi Pengujian (Postman)

Berikut adalah hasil pengujian setiap endpoint menggunakan **Postman** yang menunjukkan fungsionalitas CRUD.

<br>

**1. GET Semua Todo (`GET /todos`)**
![GET All Todos](./assets/readme/Screenshot%202025-09-03%20at%2016.03.18.png)

**2. GET Todo Berdasarkan ID (`GET /todos/:id`)**
![GET Todo by ID](./assets/readme/Screenshot%202025-09-03%20at%2016.03.34.png)

**3. POST Todo Baru (`POST /todos`)**
![POST New Todo](./assets/readme/Screenshot%202025-09-03%20at%2016.05.21.png)

**4. PUT Update Todo (`PUT /todos/:id`)**
![PUT Update Todo](./assets/readme/Screenshot%202025-09-03%20at%2016.10.09.png)

**5. DELETE Todo (`DELETE /todos/:id`)**
![DELETE Todo](./assets/readme/Screenshot%202025-09-03%20at%2016.10.41.png)