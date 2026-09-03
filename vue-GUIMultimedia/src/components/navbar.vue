src/components/Navbar.vue
<template>
 <nav>
 <h2>R4ZZ 4EVER - Onlineshop</h2>
 <div class="menu"> 
 <RouterLink to="/">Landing</RouterLink> |
 <RouterLink to="/product">Product</RouterLink> |
 <RouterLink to="/about">About</RouterLink> |
 <RouterLink to="/contact">Contact</RouterLink>
</div>

</nav>
</template>
 <style>
 nav {
  position: relative;
  display: flex;
  align-items: center;
  padding: 15px 30px;
}

.menu {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 30px;
  border-radius:20px;
  border:1px solid #d1d5db;
  background: rgb(0, 0, 15);
  padding:10px 25px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  color:white;
}
</style>