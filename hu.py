res = [5, 1, 4, 6, 8]
pjm = [
    res[0] & res[1],
    res[1] | res[4],
    res[2] ^ res[0],
    ~res[1]
]
print(pjm)
