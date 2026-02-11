# Address API Spec

## Create Address API

Endpoint : POST /api/contacts/:contactId/addresses

headers :
-Authorization : token

Request Body :

```json
{
  "street": "jalan apa",
  "city": "kota apa",
  "province": "Provinsi apa",
  "country": "Negara apa",
  "postal_code": "code pos"
}
```

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "street": "jalan apa",
    "city": "kota apa",
    "province": "Provinsi apa",
    "country": "Negara apa",
    "postal_code": "code pos"
  }
}
```

Response Body Error :

```json
{
  "errors": "country is required"
}
```

## Update Address API

Endpoint : PUT /api/contacts/:contactId/addresses/:addressId

headers :
-Authorization : token

Request Body :

```json
{
  "street": "jalan apa",
  "city": "kota apa",
  "province": "Provinsi apa",
  "country": "Negara apa",
  "postal_code": "code pos"
}
```

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "street": "jalan apa",
    "city": "kota apa",
    "province": "Provinsi apa",
    "country": "Negara apa",
    "postal_code": "code pos"
  }
}
```

Response Body Error :

```json
{
  "errors": "country is required"
}
```

## Get Address API

Endpoint : GET /api/contacts/:contactId/addresses/:addressId

headers :
-Authorization : token

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "street": "jalan apa",
    "city": "kota apa",
    "province": "Provinsi apa",
    "country": "Negara apa",
    "postal_code": "code pos"
  }
}
```

Response Body Error :

```json
{
  "errors": "contact is not found"
}
```

## List Address API

Endpoint : GET /api/contacts/:contactId/addresses

headers :
-Authorization : token

Response Body Success :

```json
{
  "data": [
    {
      "id": 1,
      "street": "jalan apa",
      "city": "kota apa",
      "province": "Provinsi apa",
      "country": "Negara apa",
      "postal_code": "code pos"
    },
    {
      "id": 2,
      "street": "jalan apa",
      "city": "kota apa",
      "province": "Provinsi apa",
      "country": "Negara apa",
      "postal_code": "code pos"
    }
  ]
}
```

Response Body Error :

```json
{
  "errors": "contact is not found"
}
```

## Remove Address API

Endpoint : DELETE /api/contacts/:contactId/addresses/:addressId

headers :
-Authorization : token

Response Body Success :

```json
{
  "data": "ok"
}
```

Response Body Error :

```json
{
  "errors": "address is not found"
}
```

```

```

```

```
