# 37-5 Load data based on route parameter, conditional formatting

## useParam() -> is used to get url param/dynamic param on component
## useParam() -> It has not any arg.
## useParam() -> It returns a object with the url param as key.

### ==> <Link to={'/product/'+key}>{name}</Link>
### ==> <Route path="/product/:productKey" Component={ProductDetail}></Route>

### ==> const ProductDetail = () => {
###         const {productKey} = useParam();
###         return(
###             <div>
###             </div> 
###          );
###     }