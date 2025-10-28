# 37-4 Dynamic path, set route path parameter

## Link component of 'react-router' is used to go none page to another page without page refresh.
## For making dynamic route we need to receive the dynamic parameter. Receive parameter by using colon sign (:) with a keyname

### ==> <Link to={'/product/'+key}>{name}</Link>
### ==> <Route path="/product/:productKey" Component={ProductDetail}></Route>