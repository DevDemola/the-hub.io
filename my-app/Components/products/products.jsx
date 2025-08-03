import "./products.css";

const Products = () => {
  return (
    <div className="oga">
      <div className="engineer">
        <h1>Products jobs</h1>
        <span className="span">view all →</span>
      </div>
      <div className="Engineerjobs">
        <div className="jobs">
          <div className="a">
            <img
              src="https://thehub-io.imgix.net/files/s3/20200904121344-171003dd08f2a2c541afa08e34cc11f2.png?fit=crop&w=300&h=300&auto=format&q=60"
              alt="Network Engineer"
            />
          </div>
          <div className="b">
            <h1>Lead Product Designer</h1>
            <span>BLAST • Berlin • Full-time</span>
          </div>
        </div>

        <div className="jobs">
          <div className="a">
            <img
              src="https://thehub-io.imgix.net/files/s3/20201007082605-8d25acdb07bba9a61dee6f6c94c5e7be.jpg?fit=crop&w=200&h=200&auto=format&q=60"
              alt="Staff Engineer"
            />
          </div>
          <div className="b">
            <h1>Technical Associate to the CTO</h1>
            <span>Pleo Technologies • Lisbon • Full-time</span>
          </div>
        </div>
        <div className="jobs">
          <div className="a">
            <img
              src="https://thehub-io.imgix.net/files/s3/20201022065527-195790f3342601bbe8a89bbb640c9304.png?fit=crop&w=300&h=300&auto=format&q=60"
              alt="Senior Products Designer"
            />
          </div>
          <div className="b">
            <h1>Senior Product Designer</h1>
            <span>Senior Designer• Berlin • Full-time</span>
          </div>
        </div>

        <div className="jobs">
          <div className="a">
            <img
              src="https://thehub-io.imgix.net/files/s3/20210407123709-0c5b880cbaaf99bf572f9a6afacbd424.jpg?fit=crop&w=300&h=300&auto=format&q=60"
              alt="Network Engineer"
            />
          </div>
          <div className="b">
            <h1>Senior UX Designer(Reasearch)</h1>
            <span>Pleo Technologies • Lisbon • Full-time</span>
          </div>
        </div>
        <div className="jobs">
          <div className="a">
            <img
              src="https://thehub-io.imgix.net/files/s3/20220715111249-4298a4209b708e0afd8ebbee42ab3d4b.png?fit=crop&w=300&h=300&auto=format&q=60"
              alt="Network Engineer"
            />
          </div>
          <div className="b">
            <h1>Lead Enterprise Product Marketing Manager</h1>
            <span>Relesys • Kaunas • Full-time</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Products;
