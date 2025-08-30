// DOM TERSIMPAN SEBAGAI POHON HIRARKI DOM (DOM TREE)
// anggap saja seperti node-node yg terbubung dengan tag html yg paling atas, kemudian dibawahnya ada node head dan body, lalu di dalam body dan head ada lagi tag-tag, dan seterusnya

// node-node pada dom tree memiliki beberapa tipe
    /*
    - element
    - attribute
    - text
    - CData Section
    - Entity Reference
    - Entity
    - Provessing Instruction
    - Comment
    - Document
    - Document type
    - Document fragment
    - Notation
    */

// NodeList = jika kita memilih lebih dari 1 node disebut dengan node list, tidak peduli dengan tipe nodenya
// HTML colection = kumpulan node tetapi khusus yg elemen html saja

// 
/*
- keduanya merupakan kumpulan node
- struktur datanya mirip array
- nodeList dapat berisi node apapun, sedangkan htmlcolection harus berisi elemen html
- HTMLColection bersifat live, sedangkan nodelist tidak
*/


// STRUKTUR HIRARKI DOM TREE
/*
- root node 
    node yg menjadi sumber dari sebua node lain di dalam DOM
    node ini yaitu "document"
- parent node
    node yg berada satu tingkat diatas node lain
    contoh : jika disebuah body terdapat elemen h1 maka body adalah parent node nya
- child node
    node yg berada satu tingkat dibawah node yg lain
    contoh : jika disebuah body terdapat elemen h1 maka h1 adalah child node nya
*/
