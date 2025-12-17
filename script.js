function validasiForm() {
  var nama = document.getElementById("nama").value;
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  if (nama === "" || email === "" || password === "") {
    alert("Semua field harus diisi!");
    return false;
  } else {
    alert("Pendaftaran berhasil!");
    return false; // supaya form tidak benar-benar terkirim
  }
}
