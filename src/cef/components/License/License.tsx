import React, { useEffect, useRef, useState } from 'react';
import { observer } from 'mobx-react';
import styles from './License.module.css';
import { ILicenceGetDataStore, LicensesData } from '../../../shared/licence';
import { systemUtil } from '../../../shared/system';

// Иконки как константы
const moveIcon = (
  <svg
    width="1.2rem"
    height="1.2rem"
    viewBox="0 0 500 500"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M487.557,237.789l-64-64c-3.051-3.051-7.659-3.947-11.627-2.304c-3.989,1.643-6.592,5.547-6.592,9.856v32h-128v-128h32c4.309,0,8.213-2.603,9.856-6.592c1.643-3.989,0.725-8.576-2.304-11.627l-64-64c-4.16-4.16-10.923-4.16-15.083,0l-64,64c-3.051,3.072-3.968,7.637-2.325,11.627c1.643,3.989,5.547,6.592,9.856,6.592h32v128h-128v-32c0-4.309-2.603-8.213-6.592-9.856c-3.925-1.664-8.555-0.747-11.627,2.304l-64,64c-4.16,4.16-4.16,10.923,0,15.083l64,64c3.072,3.072,7.68,4.011,11.627,2.304c3.989-1.621,6.592-5.525,6.592-9.835v-32h128v128h-32c-4.309,0-8.213,2.603-9.856,6.592c-1.643,3.989-0.725,8.576,2.304,11.627l64,64c2.091,2.069,4.821,3.115,7.552,3.115s5.461-1.045,7.552-3.115l64-64c3.051-3.051,3.968-7.637,2.304-11.627c-1.664-3.989-5.547-6.592-9.856-6.592h-32v-128h128v32c0,4.309,2.603,8.213,6.592,9.856c3.947,1.685,8.576,0.747,11.627-2.304l64-64C491.717,248.712,491.717,241.971,487.557,237.789z" />
  </svg>
);

const closeIcon = (
  <svg
    width="1.2rem"
    height="1.2rem"
    viewBox="0 0 330 330"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="m194.800781 164.769531 128.210938-128.214843c8.34375-8.339844 8.34375-21.824219 0-30.164063-8.339844-8.339844-21.824219-8.339844-30.164063 0l-128.214844 128.214844-128.210937-128.214844c-8.34375-8.339844-21.824219-8.339844-30.164063 0-8.34375 8.339844-8.34375 21.824219 0 30.164063l128.210938 128.214843-128.210938 128.214844c-8.34375 8.339844-8.34375 21.824219 0 30.164063 4.15625 4.160156 9.621094 6.25 15.082032 6.25 5.460937 0 10.921875-2.089844 15.082031-6.25l128.210937-128.214844 128.214844 128.214844c4.160156 4.160156 9.621094 6.25 15.082032 6.25 5.460937 0 10.921874-2.089844 15.082031-6.25 8.34375-8.339844 8.34375-21.824219 0-30.164063zm0 0" />
  </svg>
);

interface LicenseItemProps extends ILicenceGetDataStore {
  onClose: () => void;
}

const LicenseItem: React.FC<LicenseItemProps> = ({
  type,
  time,
  serial,
  player,
  code,
  onClose,
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const licenseConfig = LicensesData.find((item) => item.id === type);

  if (!licenseConfig) {
    console.error('Конфигурация лицензии не найдена для типа:', type);
    return null;
  }

  const getBackgroundClass = (picName: string) => {
    switch (picName) {
      case 'lic_1':
        return styles.roadTransport;
      case 'lic_2':
        return styles.waterTransport;
      case 'lic_3':
        return styles.airTransport;
      case 'lic_4':
        return styles.weaponLicense;
      default:
        return styles.roadTransport;
    }
  };

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [onClose]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains('move-handle')) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragStart]);

  const cardStyle = {
    background: `linear-gradient(135deg, rgb(15,15,15) 0%, rgb(${licenseConfig.gradient}) 100%)`,
    boxShadow: `0px 30px 68px 0px rgba(${licenseConfig.shadow[0]}), inset 0px 28px 101px 0px rgba(${licenseConfig.shadow[1]})`,
    transform: `translate(${position.x}px, ${position.y}px)`,
    cursor: isDragging ? 'grabbing' : 'grab',
  };

  return (
    <div 
      ref={cardRef}
      className={styles.licenseCard} 
      style={cardStyle}
      onMouseDown={handleMouseDown}
    >
      <div className={styles.licenseHeader}>
        <div className={`${styles.moveButton} move-handle`} title="Перетащить">
          {moveIcon}
        </div>
        <div className={styles.closeButton} onClick={onClose} title="Закрыть">
          {closeIcon}
        </div>
      </div>

      <div className={`${styles.licenseContent} ${getBackgroundClass(licenseConfig.pic)}`}>
        <div className={styles.licenseTitle}>
          <div className={styles.licenseLabel}>License</div>
          <h1 className={styles.licenseName}>{licenseConfig.name}</h1>
          <p className={styles.licenseExpiry}>
            until: {systemUtil.timeStampString(time)}
          </p>
        </div>

        {/* Код лицензии */}
        <div className={styles.licenseCode}>
          <div className={styles.codeValue}>{code}</div>
        </div>

        {/* Имя владельца */}
        <div className={styles.licenseOwner}>
          <div className={styles.ownerLabel}>Name</div>
          <h2 className={styles.ownerName}>{player}</h2>
        </div>

        {/* Социальный номер */}
        <div className={styles.licenseSerial}>
          <div className={styles.serialLabel}>Social №</div>
          <h2 className={styles.serialNumber}>№ {serial}</h2>
        </div>
      </div>
    </div>
  );
};

interface LicenseContainerProps {
  items: ILicenceGetDataStore[];
  onRemoveItem: (code: string) => void;
}

const LicenseContainer: React.FC<LicenseContainerProps> = ({ items, onRemoveItem }) => {
  return (
    <div className={styles.licenseContainer}>
      {items.map((item) => (
        <LicenseItem
          key={item.code}
          {...item}
          onClose={() => onRemoveItem(item.code)}
        />
      ))}
    </div>
  );
};

export default observer(LicenseContainer);
