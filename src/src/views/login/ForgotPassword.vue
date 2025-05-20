<template>
    <div>
      <Banner />
    </div>
    <div class="login-container">
        <div class="login-card">
            <h2>Reset Password</h2>
            <p>Forgot your password? That's totally fine! Just enter the email address that's linked to your account, we will send you a link to reset your password.</p>
            <form>
            <div class="form-group">
                <input type="email" placeholder="Account Number/Email Address" required>
            </div>

            <button type="submit" class="btn-primary">Reset Password</button>

            </form>
            <div style="display:flex;flex-direction: column; margin-top:1rem;">
              <router-link class="back" to="/">< Back to homepage</router-link>
              <router-link class="back" to="/login">< Remembered my password! Resume to Login</router-link>
            </div>
        </div>
    </div>


</template>
  
<script scoped>
import Banner from '@/components/Banner.vue'

export default {
    name: 'ForgotPassword',
    components: {
      Banner,
    }


}

</script>
<style scoped>
.header{
    position:relative;
    height: 5vh;
}
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f1f1f1;
}

.login-container {
  position:relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 95vh;
  background-color: #eaeaea;
}

.back {
  font-size: 0.7rem;
  color: grey;

}

.back:hover{
  text-decoration: underline;
}

.login-card h2 {
  font-size: 1.5rem;
  margin-top:0.5rem;
  margin-bottom: 0.5rem;
}

.form-group {
  margin-bottom: 15px;
  position: relative;
}

input[type="email"] {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ccc;
  font-size: 1rem;
}

.btn-primary {
  background-color: #2d6596;
  color: white;
  padding: 12px;
  width: 100%;
  border: none;
  border-radius: 30px;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 10px;
}

.btn-primary:hover {
  background-color:#042f56;
}

.links {
  display: flex;
  justify-content: center;
  font-size: 0.7rem;
  margin-top: 15px;
}

.links a {
  color: #333;
  text-decoration: underline;
}

.links a:hover{
  color:rgb(135, 131, 179);
}


@media(max-width: 800px){

  .login-card {
    background-color: white;
    border-radius: 12px;
    width: 80vw;
    height: 40%;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    padding: 4%;
    min-height:350px;
  }

  form{
    margin-top:5%;
  }

  .login-card p{
    font-size: 0.7rem;
    color:grey;
    margin-top:1rem;
  }

}

@media(min-width:801px){

  .login-card {
    background-color: white;
    border-radius: 12px;
    width: 35vw;
    height: 60%;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    padding: 4%;
    min-width: 300px;
    min-height:350px;
  }
  
  form{
    margin-top:7.5%;
  }

  .login-card p{
    font-size: 1rem;
    color:grey;
    margin-top:1rem;
  }

}


</style>
