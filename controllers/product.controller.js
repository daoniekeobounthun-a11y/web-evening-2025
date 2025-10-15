// ສົ່ງອອກ ໂມດູລທີ່ຊື່ວ່າ getALLProducts
exports.getALLProducts = (req, res) => {

  // ຕອບກັບໄປຫາ clien ສະຖານະ 200 ແລະ ຂໍ້ຄວາມ Get all product ໃນຮູບແບບ json
    res.status(200).json({
        messge:"Get all products",
    });
};