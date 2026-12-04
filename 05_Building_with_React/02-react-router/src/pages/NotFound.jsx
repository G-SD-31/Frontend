import { Link } from 'react-router';

const NotFound = () => {
  return (
    <div className='hero min-h-[70vh]'>
      <div className='hero-content text-center flex-col'>
        <h1 className='text-9xl font-extrabold text-primary'>404</h1>
        <p className='text-2xl font-semibold'>Seite nicht gefunden</p>
        <p className='text-base-content/70 max-w-md'>
          Die Seite, die du suchst, existiert nicht oder wurde verschoben.
        </p>
        <Link to='/' className='btn btn-primary mt-4'>
          Zurück zur Startseite
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
